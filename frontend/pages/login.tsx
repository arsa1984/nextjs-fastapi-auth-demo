"use client";
import { useState } from "react";
import { useRouter } from "next/router";

const API_URL =
  typeof window !== "undefined"
    ? "http://localhost:8010" // برای مرورگر در حالت dev
    : process.env.NEXT_PUBLIC_API_URL;

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // کوکی JWT بین فرانت و بک رد و بدل میشه
        body: JSON.stringify(form),
      });

      // ✅ پاسخ را دقیق بررسی کن
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setMessage("✅ Login successful!");
        console.log("🔑 Token:", data.access_token);
        setTimeout(() => router.push("/dashboard"), 1200);
      } else {
        console.error("Login error:", data);
        setMessage(`❌ ${data.detail || "Invalid credentials"}`);
      }
    } catch (err: any) {
      console.error("FETCH ERROR:", err);
      setMessage(`❌ Server error: ${err.message || err}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-xl mb-4 text-center font-semibold">Login</h2>
        <input
          className="border p-2 mb-2 w-full rounded"
          placeholder="Username"
          name="username"
          onChange={handleChange}
        />
        <input
          type="password"
          className="border p-2 mb-4 w-full rounded"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
        <p className="text-center text-sm mt-4 text-gray-600">{message}</p>
      </form>
    </div>
  );
}
