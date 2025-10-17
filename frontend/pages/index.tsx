import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">
        Welcome to Next.js + FastAPI Auth 🚀
      </h1>
      <p className="text-gray-600 mb-6">
        This is a simple demo project using FastAPI backend and Next.js frontend.
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Register
        </Link>
      </div>
    </div>
  );
}
