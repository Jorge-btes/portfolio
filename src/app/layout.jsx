import "./globals.css";
import "./projects/Projects.css";

export const metadata = {
  title: {
    default: "Jorge Bracamontes | Portfolio",
    template: "%s | Jorge Bracamontes",
  },
  description:
    "The portfolio of Jorge Bracamontes, a software engineering and technology account management student.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
