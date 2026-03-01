"use client";
import { useState } from "react";

export default function ForgotPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  async function handleForgot(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const data = await res.json();
    setMsg(data.message);
  }

  return (
    <form onSubmit={handleForgot}>
      <h1>Esqueci a senha</h1>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />

      <button>Enviar</button>
      <p>{msg}</p>
    </form>
  );
}