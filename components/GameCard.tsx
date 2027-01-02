"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import type { Game } from "@/app/data/games";

export default function GameCard({ game }: { game: Game }) {
  const router = useRouter();
  const href = `/games/${game.id}`;
  const variant = game.color === "magenta" || game.color === "yellow" ? game.color : "";

  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translateY(-6px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
  };

  return (
    <div
      className="card"
      onMouseMove={tilt}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
      onClick={(e) => {
        // <Activity> conserva el DOM: sin esto la tarjeta volvería inclinada.
        e.currentTarget.style.transform = "";
        router.push(href);
      }}
    >
      <div className="cover">
        <div className={`cover-bg ${game.cover}`} />
        <div className="label">{game.cat}</div>
      </div>
      <div className="meta">
        <div className="title">{game.title}</div>
        <div className="desc">{game.short}</div>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          <Link href={href} className={`btn ${variant}`} onClick={(e) => e.stopPropagation()}>
            JUGAR
          </Link>
        </div>
      </div>
    </div>
  );
}
