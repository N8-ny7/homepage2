"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Post = {
  id: string;
  title: string;
  author: string;
  text: string;
  tags: string[];
  likes: number;
  ownerId: string;
};

const STORAGE_KEY = "posts";
const SECRET = "hirakegoma";
const AUTH_KEY = "auth";
const USER_KEY = "userId";

export default function Home() {
  const [input, setInput] = useState("");
  const [ok, setOk] = useState(false);

  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [userId, setUserId] = useState("");

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [tagsInput, setTagsInput] = useState("");

  // 👤 ユーザーID（疑似）
  useEffect(() => {
    let id = localStorage.getItem(USER_KEY);
    if (!id) {
      id = String(Date.now());
      localStorage.setItem(USER_KEY, id);
    }
    setUserId(id);
  }, []);

  // 🔐 ログイン状態復元（ここが重要）
  useEffect(() => {
    const savedAuth = localStorage.getItem(AUTH_KEY);
    if (savedAuth === "true") {
      setOk(true);
    }
  }, []);

  // 📦 投稿読み込み
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setPosts(JSON.parse(saved));
    setLoaded(true);
  }, []);

  // 💾 保存
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts, loaded]);

  // 🔐 ログイン
  if (!ok) {
    return (
      <main style={{ padding: 40, textAlign: "center" }}>
        <h1>🔐 ホームページ</h1>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="パスワード"
          style={{ padding: 10, marginTop: 10 }}
        />

        <br />

        <button
          onClick={() => {
            if (input === SECRET) {
              setOk(true);
              localStorage.setItem(AUTH_KEY, "true");
            } else {
              alert("パスワード違うで");
            }
          }}
          style={{ marginTop: 10, padding: 10 }}
        >
          入る
        </button>
      </main>
    );
  }

  // 📝 投稿作成
  const addPost = () => {
    if (!title || !author || !text) return;

    const newPost: Post = {
      id: String(Date.now()),
      title,
      author,
      text,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      likes: 0,
      ownerId: userId,
    };

    setPosts((prev) => [newPost, ...prev]);

    setTitle("");
    setAuthor("");
    setText("");
    setTagsInput("");
  };

  // 🗑 削除（投稿者のみ）
  const deletePost = (id: string, ownerId: string) => {
    if (ownerId !== userId) {
      alert("投稿者しか削除できません");
      return;
    }

    const ok = confirm("削除する？");
    if (!ok) return;

    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <main style={{ padding: 20, maxWidth: 650, margin: "0 auto" }}>
      <h1>📚 ホームページ</h1>

      {/* 投稿フォーム */}
      <div style={{ marginTop: 20, padding: 15, border: "1px solid #ddd" }}>
        <input
          placeholder="タイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", marginBottom: 8 }}
        />

        <input
          placeholder="作者"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={{ width: "100%", marginBottom: 8 }}
        />

        <input
          placeholder="タグ（カンマ区切り）"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          style={{ width: "100%", marginBottom: 8 }}
        />

        <textarea
          placeholder="本文"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "100%", height: 200 }}
        />

        <button onClick={addPost} style={{ marginTop: 10 }}>
          投稿する
        </button>
      </div>

      {/* 投稿一覧 */}
      {posts.length === 0 ? (
        <p style={{ marginTop: 20, color: "gray" }}>
          まだ投稿がありません
        </p>
      ) : (
        posts.map((post) => (
          <div
            key={post.id}
            style={{
              marginTop: 25,
              padding: 15,
              border: "1px solid #ddd",
              borderRadius: 10,
            }}
          >
            <Link href={`/post/${post.id}`}>
              <h2 style={{ cursor: "pointer" }}>{post.title}</h2>
            </Link>

            <p style={{ color: "gray", fontSize: 14 }}>
              by {post.author}
            </p>

            <div>
              {post.tags.map((tag) => (
                <span key={tag} style={{ marginRight: 8, color: "blue" }}>
                  #{tag}
                </span>
              ))}
            </div>

            {/* 削除ボタン */}
            {post.ownerId === userId && (
              <button
                onClick={() => deletePost(post.id, post.ownerId)}
                style={{
                  marginTop: 10,
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: 5,
                }}
              >
                削除
              </button>
            )}
          </div>
        ))
      )}
    </main>
  );
}