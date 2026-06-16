"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useParams } from 'next/navigation';

type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; username: string };
};

type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  authorId: string;
  author: { id: string; username: string };
  comments: Comment[];
};

export default function PostDetails() {
  const params = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentContent, setCommentContent] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/posts/${params.id}`)
      .then(res => res.json())
      .then(data => {
        setPost(data);
        setLoading(false);
      });
  }, [params.id]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim()) return;
    setCommentLoading(true);

    const res = await fetch(`/api/posts/${params.id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: commentContent }),
    });

    if (res.ok) {
      const newComment = await res.json();
      setPost(prev => prev ? { ...prev, comments: [...prev.comments, newComment] } : null);
      setCommentContent('');
    }
    setCommentLoading(false);
  };

  const handleDeletePost = async () => {
    if (confirm("Are you sure you want to delete this post?")) {
      const res = await fetch(`/api/posts/${params.id}`, { method: 'DELETE' });
      if (res.ok) window.location.href = '/';
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading post...</div>;
  if (!post) return <div style={{ textAlign: 'center', padding: '2rem' }}>Post not found.</div>;

  return (
    <div className="animate-fade-in">
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="flex-between" style={{ marginBottom: '1rem' }}>
          <h1 style={{ marginBottom: 0 }}>{post.title}</h1>
          {user && user.id === post.authorId && (
            <button onClick={handleDeletePost} className="btn btn-danger" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Delete</button>
          )}
        </div>
        <div style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.875rem' }}>
          By {post.author.username} | {new Date(post.createdAt).toLocaleDateString()}
        </div>
        <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>
          {post.content}
        </div>
      </div>

      <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Comments ({post.comments.length})</h2>
        
        {user ? (
          <form onSubmit={handleAddComment} style={{ marginBottom: '2rem' }} className="card">
            <div className="input-group">
              <textarea 
                value={commentContent} 
                onChange={e => setCommentContent(e.target.value)} 
                placeholder="Write a comment..."
                style={{ minHeight: '80px' }}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={commentLoading}>
              {commentLoading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <div className="card" style={{ marginBottom: '2rem', textAlign: 'center', padding: '2rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>Log in to join the conversation.</p>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {post.comments.map(comment => (
            <div key={comment.id} className="card" style={{ padding: '1rem' }}>
              <div style={{ fontWeight: 500, marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>{comment.author.username}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)' }}>{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
