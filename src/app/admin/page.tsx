"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { login, loginWithGoogleSession } from "@/lib/api";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import GoogleIcon from "@/components/site/GoogleIcon";
import styles from "./admin.module.css";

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
    } catch (err) {
      setError(
        (err instanceof Error && err.message) ||
          "Credenciales incorrectas. Inténtalo de nuevo.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.login}>
      <Link href="/" className={styles.brand} translate="no">
        <img src="/home/dragon-marca.webp" alt="" width={46} height={38} />
        McDrac
      </Link>
      <div className={styles.loginPanel}>
        <h1>Entrar al panel</h1>

        <button
          type="button"
          className={`${styles.btn} ${styles.google}`}
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <GoogleIcon />
          Entrar con Google
        </button>

        <p className={styles.muted}>O con tu contraseña:</p>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="admin-email">Correo</label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="admin-password">Contraseña</label>
            <div className={styles.password}>
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`${styles.btn} ${styles.enter}`}
            disabled={loading}
            aria-busy={loading}
          >
            {loading && <span className={styles.spinner} aria-hidden="true" />}
            {loading ? "Entrando…" : "Entrar"}
          </button>
        </form>
      </div>
    </main>
  );
}
