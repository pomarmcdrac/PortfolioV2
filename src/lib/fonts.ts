import { Archivo, Red_Hat_Display } from "next/font/google";

const archivo = Archivo({ subsets: ["latin"], display: "swap" });

// Titulares del sitio público (ver --font-display en home.module.css).
const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const siteFonts = `${archivo.className} ${redHatDisplay.variable}`;
