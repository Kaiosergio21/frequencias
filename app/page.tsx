"use client";
import { useRef, useState,useEffect } from "react";

export default function Home() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [timeString, setTimeString] = useState("00:00:00");
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

  function parseTime(str: string) {
    const [h, m, s] = str.split(":").map(Number);
    return h * 3600 + m * 60 + s;
  }

  const [theme, setTheme] = useState<"purple" | "orange">("purple");

useEffect(() => {
  document.body.classList.remove("theme-purple", "theme-orange");
  document.body.classList.add(theme === "purple" ? "theme-purple" : "theme-orange");
}, [theme]);

  function formatTime(seconds: number) {
    const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function handleTimeEdit(e: React.ChangeEvent<HTMLInputElement>) {
    let digits = e.target.value.replace(/\D/g, "");
    if (digits.length > 6) digits = digits.slice(0, 6);

    const h = digits.slice(0, 2).padEnd(2, "0");
    const m = digits.slice(2, 4).padEnd(2, "0");
    const s = digits.slice(4, 6).padEnd(2, "0");

    setTimeString(`${h}:${m}:${s}`);
  }

  function startFrequency(freq: number) {
    stopFrequency(); // GARANTE que não tem outro áudio tocando

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.connect(ctx.destination);
    osc.start();

    audioCtxRef.current = ctx;
    oscillatorRef.current = osc;

    const total = parseTime(timeString);

    if (total > 0) {
      setRemainingSeconds(total);

      intervalRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          if (prev === null || prev <= 1) {
            stopFrequency(); // 🔥 aqui para automaticamente
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    }
  }

  function stopFrequency() {
    // para o timer
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // para o áudio REAL
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current.disconnect();
      oscillatorRef.current = null;
    }

    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }

    setRemainingSeconds(null);
  }

  const displayTime =
    remainingSeconds !== null ? formatTime(remainingSeconds) : timeString;

    const [menuOpen, setMenuOpen] = useState(false);

    const [customFreq, setCustomFreq] = useState(0);



  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6">

       {/* BOTÃO MENU */}
<button
  onClick={() => setMenuOpen(!menuOpen)}
  className="absolute top-4 right-4 z-50 text-3xl"
>
  ☰
</button>

{/* MENU LATERAL */}
<div
  className={`fixed top-0 right-0 h-full w-64 opacity-80
    bg-purple shadow-lg p-6 transition-transform duration-300
  ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
>
  <h2 className="text-xl font-bold mb-6">Menu</h2>

  <button
    className="block w-full text-left mb-4 text-lg"
    onClick={() => {
      console.log("Login");
      setMenuOpen(false);
    }}
  >
    🔐 Login
  </button>

  <button
    className="block w-full text-left mb-4 text-lg"
    onClick={() => {
      console.log("Presets");
      setMenuOpen(false);
    }}
  >
    🎵 Presets
  </button>
  

  <button
    className="block w-full text-left mb-4 text-lg text-red-600"
    onClick={() => {
      console.log("Logout");
      setMenuOpen(false);
    }}
  >
    🚪 Logout
  </button>
</div>

<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
/>


<div className="social-links">
  <a
    href="https://github.com/Kaiosergio21/macro_calculator"
    target="_blank"
    title="GitHub"
  >
    <i className="fa-brands fa-github"></i>
  </a>

  <a
    href="https://www.linkedin.com/in/kaiosergionunes/"
    target="_blank"
    title="LinkedIn"
  >
    <i className="fa-brands fa-linkedin"></i>
  </a>
</div>


      <h1 className="text-3xl font-bold">Gerador de Frequência</h1>

      {/* TIMER */}
      <input
        value={displayTime}
        onChange={handleTimeEdit}
        disabled={remainingSeconds !== null}
        className="text-4xl w-100 font-mono px-6 py-2 rounded-xl text-center border"
      />

  <div className="flex flex-col items-center gap-2">

  <input
    type="number"
    min={1}
    max={1000}
    value={customFreq}
    className="freq-input"
    onChange={(e) => {
      let value = Number(e.target.value);
      if (value < 1) value = 1;
      if (value > 1000) value = 1000;
      setCustomFreq(value);
    }}
  />

  <input
    type="range"
    min={1}
    max={1000}
    value={customFreq}
    onChange={(e) => setCustomFreq(Number(e.target.value))}
    className="freq-slider"
  />

  <span className="text-lg font-mono">
    {customFreq} Hz
  </span>

</div>


<button
  onClick={() => {
    if (customFreq > 0) startFrequency(customFreq);
  }}
  className="px-4 py-2 border rounded-full"
>
  frequência personalizada
</button>




      {/* BOTÕES */}
      <div className="flex gap-3">
        <button onClick={() => startFrequency(10)} className="px-4 py-2 border rounded-full">
          Sono (10Hz)
        </button>
        <button onClick={() => startFrequency(40)} className="px-4 py-2 border rounded-full">
          Foco (40Hz)
        </button>
        <button onClick={() => startFrequency(528)} className="px-4 py-2 border rounded-full">
          Relax (528Hz)
        </button>
      </div>

      <button onClick={stopFrequency} className="parar">
        Parar
      </button>


{/* BOTÕES DE TEMA (canto inferior esquerdo) */}
<div className="theme-switcher">
  <div
    className="theme-rect purple"
    onClick={() => setTheme("purple")}
    title="Tema Lilás"
  ></div>

  <div
    className="theme-rect orange"
    onClick={() => setTheme("orange")}
    title="Tema Laranja"
  ></div>
</div>

    </main>
  );
}
