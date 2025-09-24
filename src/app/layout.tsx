import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Business Cards",
  description: "Premium and stylish business cards for professionals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* Navbar */}
        <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow">
          <h1 className="text-2xl font-bold">BizCards</h1>
          <div className="space-x-6">
            <Link href="/" className="hover:text-gray-200">Home</Link>
            <Link href="/about" className="hover:text-gray-200">About</Link>
            <Link href="/services" className="hover:text-gray-200">Services</Link>
            <Link href="/contact" className="hover:text-gray-200">Contact</Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-grow container mx-auto px-6 py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 text-center py-6">
          <p>&copy; {new Date().getFullYear()} BizCards. All rights reserved.</p>
          <p className="text-sm mt-2">Crafting professional business cards with style.</p>
        </footer>
      </body>
    </html>
  );
}
