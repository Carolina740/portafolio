import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carolina Gutiérrez | Estudiante de Ingeniería de Sistemas",
  description:
    "Portafolio de Carolina Gutiérrez, estudiante de Ingeniería de Sistemas. Desarrollo web con React y Next.js, y diseño de interfaces para sistemas de escritorio.",
  openGraph: {
    title: "Carolina Gutiérrez | Estudiante de Ingeniería de Sistemas",
    description:
      "Desarrollo web con React y Next.js, e interfaces para sistemas de escritorio.",
    type: "website",
    locale: "es_BO",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
