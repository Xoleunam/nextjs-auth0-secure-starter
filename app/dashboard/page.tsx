'use client';
import { useUser } from '@auth0/nextjs-auth0/client';

export default function Dashboard() {
  const { user, error, isLoading } = useUser();

  if (isLoading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!user) {
    window.location.href = '/api/auth/login';
    return null;
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Bienvenido, {user.name}</p>
      <img src={user.picture} alt="Avatar" />
      <a href="/api/auth/logout">Logout</a>
    </main>
  );
}