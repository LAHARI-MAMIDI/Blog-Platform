"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  author: { username: string };
  _count: { comments: number };
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setPosts(data);
        } else {
          console.error('API Error:', data);
          setPosts([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch Error:', err);
        setPosts([]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', background: 'linear-gradient(to right, var(--primary-color), #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Discover Latest Insights
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          Join the conversation, read premium content, and share your thoughts.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading posts...</div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {posts.map(post => (
            <Link key={post.id} href={`/post/${post.id}`}>
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{post.title}</h3>
                <p style={{ color: 'var(--text-secondary)', flex: 1, marginBottom: '1rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  {post.content}
                </p>
                <div className="flex-between" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  <span>By {post.author.username}</span>
                  <span>{post._count.comments} Comments</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
