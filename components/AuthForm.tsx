"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

// Sin autenticación real: enviar o entrar como invitado solo navega a la biblioteca.
export default function AuthForm() {
  const router = useRouter();
  const [tab, setTab] = useState<"in" | "up">("in");

  const enter = () => router.push("/");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    enter();
  };

  return (
    <div className="av-auth-wrap fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark" />
          <h2 className="neon-cyan">ARCADE VAULT</h2>
          <div className="mono mt-1.5 text-[11px] tracking-[0.16em] text-(--ink-faint)">
            ACCESO AL SISTEMA · v2.6
          </div>
        </div>

        <div className="auth-tabs">
          <button type="button" className={tab === "in" ? "on" : ""} aria-pressed={tab === "in"} onClick={() => setTab("in")}>
            INICIAR SESIÓN
          </button>
          <button type="button" className={tab === "up" ? "on" : ""} aria-pressed={tab === "up"} onClick={() => setTab("up")}>
            CREAR CUENTA
          </button>
        </div>

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="auth-user">Usuario</label>
            <input id="auth-user" autoComplete="username" placeholder="px_kai" />
          </div>
          {tab === "up" && (
            <div className="field slide-in">
              <label htmlFor="auth-email">Correo electrónico</label>
              <input id="auth-email" type="email" autoComplete="email" placeholder="jugador@vault.gg" />
            </div>
          )}
          <div className="field">
            <label htmlFor="auth-pass">Contraseña</label>
            <input id="auth-pass" type="password" autoComplete={tab === "in" ? "current-password" : "new-password"} placeholder="••••••••" />
          </div>

          <button className="btn lg mt-2 w-full" type="submit">
            {tab === "in" ? "ENTRAR AL VAULT" : "CREAR Y JUGAR"}
          </button>
        </form>

        <button type="button" className="btn ghost mt-2.5 w-full" onClick={enter}>
          JUGAR COMO INVITADO
        </button>

        <div className="auth-divider">O CONTINÚA CON</div>
        <div className="social">
          <button className="btn ghost whitespace-pre" type="button">
            {"◆  GOOGLE"}
          </button>
          <button className="btn ghost whitespace-pre" type="button">
            {"▣  GITHUB"}
          </button>
        </div>

        <div className="mt-[18px] text-center text-[11px] tracking-[0.1em] text-(--ink-faint)">
          AL ENTRAR ACEPTAS LOS TÉRMINOS DEL SALÓN ARCADE
        </div>
      </div>
    </div>
  );
}
