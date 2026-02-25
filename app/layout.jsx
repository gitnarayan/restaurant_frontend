import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export const metadata = {
    title: "Restaurant Finder",
    description: "Nearby restaurant search with JWT auth",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="antialiased bg-gray-100 text-gray-900">
                <AuthProvider>
                    <Navbar />
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
