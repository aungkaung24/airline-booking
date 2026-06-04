import "./globals.css";

export const metadata = {
  title: "Dairy Flat Airways",
  description: "Airline booking system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}