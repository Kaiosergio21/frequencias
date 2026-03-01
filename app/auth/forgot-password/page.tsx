"use client";
import { useState } from "react";

export default function ResetPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password })
    });

    const data = await res.json();
    setMsg(data.message || data.error);
  }

  return (
    <form onSubmit={handleReset}>
      <h1>Nova senha</h1>

      <input placeholder="Token do email" onChange={e => setToken(e.target.value)} />
      <input type="password" placeholder="Nova senha" onChange={e => setPassword(e.target.value)} />

      <button>Alterar senha</button>
      <p>{msg}</p>
    </form>
  );
}