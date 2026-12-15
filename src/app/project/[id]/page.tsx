import { redirect } from "next/navigation";

// Las fichas de proyectos del portafolio anterior ya no se publican:
// cualquier enlace viejo lleva a los productos en producción de la home.
export default function ProjectPage() {
  redirect("/#cases");
}
