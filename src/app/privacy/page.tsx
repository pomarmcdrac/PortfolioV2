"use client";

import LegalPage from "@/components/site/LegalPage";
import { useLanguage } from "@/context/LanguageContext";

const EMAIL_ADDRESS = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "legal@mcdrac.com";

export default function PrivacyPolicyPage() {
  const { language } = useLanguage();
  const isEs = language === "ES";

  return (
    <LegalPage
      title={isEs ? "Política de Privacidad" : "Privacy Policy"}
      updated={isEs ? "Última actualización: Diciembre 2026" : "Last updated: December 2026"}
    >
      {isEs ? (
        <>
          <section>
            <p>
              Esta Política de Privacidad describe cómo se recopilan, utilizan y protegen sus datos
              personales al interactuar con el sitio web <strong>mcdrac.com</strong>.
            </p>
          </section>

          <section>
            <h2>1. Responsable del Tratamiento</h2>
            <p>
              El responsable del tratamiento de los datos recopilados en este sitio web es{" "}
              <strong>Omar Alejandro Morales Mendoza</strong>, con correo de contacto principal:{" "}
              <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>.
            </p>
          </section>

          <section>
            <h2>2. Datos Personales que Recopilamos</h2>
            <p>
              Recopilamos únicamente los datos necesarios para brindar las funcionalidades del
              sitio:
            </p>
            <ul>
              <li>
                <strong>Autenticación con Google (Google OAuth):</strong> Si verifica su cuenta para
                agendar una reunión, recopilamos su nombre, dirección de correo electrónico y foto
                de perfil.
              </li>
              <li>
                <strong>Formulario de Citas (Google Calendar):</strong> Al agendar una reunión,
                solicitamos su nombre completo, correo electrónico, teléfono de contacto y detalles
                o notas de la sesión.
              </li>
              <li>
                <strong>Datos Técnicos y de Navegación:</strong> Información técnica no
                identificable y de rendimiento del sitio gestionada por nuestro proveedor de hosting
                (Vercel).
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Finalidad del Tratamiento de Datos</h2>
            <p>Los datos personales se procesan estrictamente con las siguientes finalidades:</p>
            <ul>
              <li>Agendar y sincronizar citas directamente en Google Calendar.</li>
              <li>Verificar la identidad de quien agenda una reunión.</li>
              <li>Atender solicitudes, dudas o propuestas de colaboración técnica recibidas.</li>
            </ul>
          </section>

          <section>
            <h2>4. Proveedores y Terceros</h2>
            <p>
              Para garantizar el correcto funcionamiento técnico del sitio, compartimos datos
              esenciales con los siguientes proveedores:
            </p>
            <ul>
              <li>
                <strong>Supabase Inc.</strong>: Para el almacenamiento seguro de bases de datos de
                comentarios y la autenticación de usuarios.
              </li>
              <li>
                <strong>Google LLC (Google Calendar API):</strong> Para programar y enviar
                invitaciones a reuniones de Google Meet.
              </li>
              <li>
                <strong>Vercel Inc.</strong>: Para el alojamiento técnico y análisis de rendimiento.
              </li>
            </ul>
          </section>

          <section>
            <h2>5. Conservación de Datos</h2>
            <p>
              Los comentarios publicados antes en el blog ya no se muestran en el sitio y puede
              solicitar su eliminación. Los datos de reservas se mantendrán por un plazo máximo de
              un año posterior al evento para efectos de seguimiento profesional, o bien, hasta que
              solicite su eliminación.
            </p>
          </section>

          <section>
            <h2>6. Derechos del Usuario (ARCO)</h2>
            <p>
              Usted tiene pleno derecho a acceder, rectificar, cancelar u oponerse al tratamiento de
              sus datos personales. Puede solicitar de manera gratuita la eliminación de su cuenta,
              sus comentarios anteriores en el blog o la cancelación de citas enviando un correo
              electrónico directamente a <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>. Su
              solicitud será procesada en un plazo menor a 72 horas.
            </p>
          </section>

          <section>
            <h2>7. Seguridad y Encriptación</h2>
            <p>
              Utilizamos encriptación de datos SSL/TLS de extremo a extremo en todas las
              comunicaciones del sitio y limitamos estrictamente el acceso a las variables de
              entorno de base de datos a nivel de servidor mediante APIs privadas y seguras.
            </p>
          </section>
        </>
      ) : (
        <>
          <section>
            <p>
              This Privacy Policy describes how your personal data is collected, used, and protected
              when interacting with the website <strong>mcdrac.com</strong>.
            </p>
          </section>

          <section>
            <h2>1. Data Controller</h2>
            <p>
              The data controller responsible for the processing of data collected on this website
              is <strong>Omar Alejandro Morales Mendoza</strong>, with the primary contact email:{" "}
              <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>.
            </p>
          </section>

          <section>
            <h2>2. Personal Data We Collect</h2>
            <p>We collect only the data necessary to provide the website&apos;s functionalities:</p>
            <ul>
              <li>
                <strong>Google Authentication (Google OAuth):</strong> If you verify your account to
                schedule a meeting, we collect your name, email address, and profile picture.
              </li>
              <li>
                <strong>Booking Form (Google Calendar):</strong> When scheduling a meeting, we
                request your full name, email address, contact phone, and session context/notes.
              </li>
              <li>
                <strong>Technical and Navigational Data:</strong> Technical, non-identifiable, and
                performance information managed by our hosting provider (Vercel).
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Purpose of Data Processing</h2>
            <p>Personal data is strictly processed for the following purposes:</p>
            <ul>
              <li>To schedule and synchronize meetings directly in Google Calendar.</li>
              <li>To verify the identity of whoever books a meeting.</li>
              <li>To answer requests, inquiries, or professional collaboration proposals.</li>
            </ul>
          </section>

          <section>
            <h2>4. Third-Party Services</h2>
            <p>
              To ensure correct technical operation of the site, we share essential data with the
              following providers:
            </p>
            <ul>
              <li>
                <strong>Supabase Inc.</strong>: For secure database storage of comments and user
                session authorization.
              </li>
              <li>
                <strong>Google LLC (Google Calendar API):</strong> To schedule and send invitations
                to Google Meet virtual calls.
              </li>
              <li>
                <strong>Vercel Inc.</strong>: For technical hosting and performance analytics.
              </li>
            </ul>
          </section>

          <section>
            <h2>5. Data Retention</h2>
            <p>
              Comments previously posted on the blog are no longer shown on the site, and you can
              request their deletion. Booking details will be kept for a maximum of one year
              following the event for professional follow-up purposes, or until you request their
              deletion.
            </p>
          </section>

          <section>
            <h2>6. User Rights</h2>
            <p>
              You have the full right to access, rectify, cancel, or object to the processing of
              your personal data. You can request the deletion of your account, past blog comments,
              or scheduled meetings at any time and free of charge by writing to{" "}
              <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>. Your request will be
              processed in less than 72 hours.
            </p>
          </section>

          <section>
            <h2>7. Security and Encryption</h2>
            <p>
              We use end-to-end SSL/TLS data encryption for all communications and restrict access
              to backend environment variables via secure server-side routes.
            </p>
          </section>
        </>
      )}
    </LegalPage>
  );
}
