// src/app/page.tsx
'use client';
import Link from 'next/link';
import { useUser } from '@auth0/nextjs-auth0/client';

export default function Home() {
  const { user, isLoading } = useUser();

  if (isLoading) return <p>Cargando usuario...</p>;

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Bienvenido a Next.js + Auth0</h1>

      {user ? (
        <div>
          <p>Hola, {user.name}</p>
          <Link href="/dashboard" className="mr-4 text-blue-600 underline">
            Dashboard
          </Link>
          <Link href="/api/auth/logout" className="text-red-600 underline">
            Logout
          </Link>
        </div>
      ) : (
        <Link href="/api/auth/login" className="text-blue-600 underline">
          Login
        </Link>
      )}
    </main>
  );
}