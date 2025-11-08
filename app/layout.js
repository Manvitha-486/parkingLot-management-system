import "./globals.css";
import Navbar from "./components/navbar";

export const metadata = {
  title: "Library Management System",
  description: "Manage your books efficiently",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="container mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
       