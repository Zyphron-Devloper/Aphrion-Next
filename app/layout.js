import "./globals.css";

export const metadata = {
  title: "Aphrion",
  description: "Aphrion Roblox systems and payment verification portal."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

