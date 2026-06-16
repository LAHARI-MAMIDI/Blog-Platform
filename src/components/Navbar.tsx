"use client";

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, padding: '1rem 2rem' }}>
      <div className="flex-between" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>
          DevBlog
        </Link>
        <nav className="flex-gap">
          <Link href="/" className="btn btn-outline" style={{ border: 'none' }}>Home</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="btn btn-outline" style={{ border: 'none' }}>Dashboard</Link>
              <button onClick={logout} className="btn btn-danger">Logout ({user.username})</button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline">Login</Link>
              <Link href="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
