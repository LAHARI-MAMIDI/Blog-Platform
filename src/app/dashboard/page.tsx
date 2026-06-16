"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('user')) {
      router.push('/login');
    }
  }, [router]);

  if (!user) return null;

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Failed to create post');
      setLoading(false);
      return;
    }

    setSuccess('Post created successfully!');
    setTitle('');
    setContent('');
    setLoading(false);
    // In a real app, we might redirect to the post or refresh a list
    setTimeout(() => {
        router.push('/');
    }, 1500);
  };

  return (
    <div className="animate-fade-in">
      <h1 style={{ marginBottom: '2rem' }}>Dashboard</h1>
      
      <div className="card">
        <h2 style={{ marginBottom: '1.5rem' }}>Create a New Post</h2>
        <form onSubmit={handleCreatePost}>
          <div className="input-group">
            <label>Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Content</label>
            <textarea value={content} onChange={e => setContent(e.target.value)} required />
          </div>
          {error && <div className="error-text" style={{ marginBottom: '1rem' }}>{error}</div>}
          {success && <div style={{ color: '#10b981', marginBottom: '1rem' }}>{success}</div>}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Publishing...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </div>
  );
}
