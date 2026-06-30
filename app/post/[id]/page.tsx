"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Post = {
  id: string;
  title: string;
  author: string;
  text: string;
  tags: string[];
  likes: number;
};

const STORAGE_KEY = "posts";

export default function PostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;

    const posts: Post[] = JSON.parse(saved);
    const found = posts.find((p) => p.id === id);

    setPost(found || null);
  }, [id]);

  if (!post) return <p style={{ padding: 20 }}>見つかりません</p>;

  return (
    <main style={{ padding: 20, maxWidth: 650, margin: "0 auto" }}>
      {/* 戻るボタン（ブラウザ戻る対応） */}
      <button onClick={() => router.back()}>
        ← 戻る
      </button>

      <h1 style={{ marginTop: 20 }}>{post.title}</h1>

      <p style={{ color: "gray" }}>by {post.author}</p>

      <p style={{ whiteSpace: "pre-wrap", marginTop: 20 }}>
        {post.text}
      </p>

      <div style={{ marginTop: 10 }}>
        {post.tags.map((tag) => (
          <span key={tag} style={{ marginRight: 8, color: "blue" }}>
            #{tag}
          </span>
        ))}
      </div>
    </main>
  );
}