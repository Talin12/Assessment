"use client";

import Link from "next/link";

import { useAuth } from "@/context/auth-context";

export default function HomePage() {
  const { user, isLoading, logout } = useAuth();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold tracking-tight">TaskFlow</h1>
      <p className="text-lg text-gray-600">
        A full-stack task management application.
      </p>

      {isLoading ? (
        <p className="text-sm text-gray-400">Loading session...</p>
      ) : user ? (
        <div className="flex flex-col items-center gap-3">
          <p className="text-sm text-gray-700">
            Signed in as <span className="font-semibold">{user.email}</span>
          </p>
          <button
            onClick={logout}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Log out
          </button>
        </div>
      ) : (
        <div className="flex gap-3">
          <Link
            href="/login"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Sign up
          </Link>
        </div>
      )}
    </main>
  );
}
