"use client";
import { useState } from "react";

const API_URL =
  typeof window !== "undefined"
    ? "http://localhost:8010"
    : process.env.NEXT_PUBLIC_API_URL;

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  console.log("🔍 API URL (runtime):", API_URL);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setMessage("✅ Registered successfully!");
      } else {
        const data = await res.json();
        setMessage(`❌ Error: ${data.detail || "Something went wrong"}`);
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
        <h2 className="text-xl mb-4 text-center font-semibold">Register</h2>
        <input
          className="border p-2 mb-2 w-full rounded"
          placeholder="Username"
          name="username"
          onChange={handleChange}
        />
        <input
          className="border p-2 mb-2 w-full rounded"
          placeholder="Email"
          name="email"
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
          Register
        </button>
        <p className="text-center text-sm mt-4 text-gray-600">{message}</p>
      </form>
    </div>
  );
}

