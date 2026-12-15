export type ProjectCategory = "Mobile" | "Frontend" | "Backend" | "Full Stack" | "IoT & Domótica";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  techStack: string[];
  imageUrl?: string;
  repoUrl?: string; // Opcional
  liveUrl?: string; // Opcional
  isConfidential?: boolean; // Indica si el proyecto tiene restricciones de confidencialidad
  featured?: boolean; // Para destacar en home
  order?: number; // Para ordenar explícitamente
}
