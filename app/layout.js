import "./globals.css";

export const metadata = {
  title: "SMSFNF — The Ultimate SMS Ecosystem",
  description:
    "A unified dashboard, real-time Discord webhooks, and advanced OTP parsing algorithms — engineered for scale, built for speed.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#ffffff" }}>
        {children}
      </body>
    </html>
  );
}
