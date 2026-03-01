"use client";

import { useState } from "react";
import Link from "next/link"; // ✅ FALTAVA ISSO

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      setMsg(data.error);
      return;
    }

    localStorage.setItem("token", data.token);
    setMsg("Login realizado com sucesso!");
  }

  return (
    <form onSubmit={handleLogin}>
      <h1>Login</h1>

      <input 
        placeholder="Email" 
        onChange={e => setEmail(e.target.value)} 
      />

      <input 
        type="password" 
        placeholder="Senha" 
        onChange={e => setPassword(e.target.value)} 
      />

      <button>Entrar</button>

      <p>{msg}</p>

      <p>
        Não tem conta?{" "}
        <Link href="/auth/register">Criar conta</Link>
      </p>

      <p>
        Esqueceu a senha?{" "}
        <Link href="/auth/forgot-password">Recuperar senha</Link>
      </p>
    </form>
  );
}