import Link from "next/link";

export default function Home() {
    return (
        <main className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded shadow-md w-full max-w-lg text-center">
                <h1 className="text-3xl font-bold mb-3">Nearby Restaurants</h1>
                <p className="text-gray-600 mb-6">
                    Login and search restaurants by your current location.
                </p>
                <Link
                    href="/login"
                    className="inline-block bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
                >
                    Go to Login
                </Link>
            </div>
        </main>
    );
}
