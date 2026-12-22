"use client";

import { useEffect, useState } from "react";
import { login, loginWithGoogleSession } from "@/lib/api";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2 } from "lucide-react";

// Los visitantes también inician sesión con Google en el sitio. Esta marca
// indica que el acceso se pidió desde el panel.
const GOOGLE_LOGIN_KEY = "admin_google_login";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!sessionStorage.getItem(GOOGLE_LOGIN_KEY)) return;

    const finishGoogleLogin = async () => {
      setLoading(true);
      try {
        const { data } = await supabase.auth.getSession();
        sessionStorage.removeItem(GOOGLE_LOGIN_KEY);
        if (!data.session) {
          throw new Error("No se completó el acceso con Google.");
        }
        await loginWithGoogleSession(data.session.access_token);
        router.push("/admin/schedule");
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo iniciar sesión con Google.",
        );
        setLoading(false);
      }
    };
    finishGoogleLogin();
  }, [router]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError("");
    sessionStorage.setItem(GOOGLE_LOGIN_KEY, "1");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/admin`,
        queryParams: { prompt: "select_account" },
      },
    });
    if (error) {
      sessionStorage.removeItem(GOOGLE_LOGIN_KEY);
      setError("No se pudo abrir Google. Inténtalo de nuevo.");
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = await login(email, password);
      if (token) {
        router.push("/admin/projects");
      }
    } catch (err: any) {
      setError(err.message || "Credenciales incorrectas. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--color-background)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "2.5rem",
          background: "var(--color-surface)",
          borderRadius: "24px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h1
          style={{
            marginBottom: "1.5rem",
            textAlign: "center",
            fontSize: "1.8rem",
          }}
        >
          Admin Access
        </h1>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "1rem",
            borderRadius: "12px",
            background: "white",
            color: "#1f1f1f",
            border: "none",
            fontWeight: "bold",
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          Entrar con Google
        </button>

        <p
          style={{
            margin: "1.2rem 0",
            textAlign: "center",
            fontSize: "0.85rem",
            color: "rgba(255,255,255,0.6)",
          }}
        >
          o con tu contraseña
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.8rem",
                borderRadius: "12px",
                background: "rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "white",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontSize: "0.9rem",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "0.8rem 3rem 0.8rem 0.8rem",
                  borderRadius: "12px",
                  background: "rgba(0,0,0,0.2)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "white",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                style={{
                  position: "absolute",
                  right: "0.8rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "flex",
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.6)",
                  cursor: "pointer",
                }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <p style={{ color: "#ff4444", fontSize: "0.85rem" }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "1rem",
              borderRadius: "12px",
              background: "var(--color-primary)",
              color: "white",
              border: "none",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "0.5rem",
              opacity: loading ? 0.7 : 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Iniciando sesión...
              </>
            ) : (
              "Entrar"
            )}
          </button>
        </form>
      </motion.div>
      <style jsx global>{`
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  );
}
