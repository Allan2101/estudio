import { useEffect, useState } from "react";
import { ambience } from "../lib/ambience";
import { useScrollLock } from "../lib/hooks";
import { Eucalyptus, Logo } from "./art";

export function EntranceGate({ onEnter }: { onEnter: () => void }) {
  const [phase, setPhase] = useState<"closed" | "opening" | "gone">("closed");
  useScrollLock(phase !== "gone");

  useEffect(() => {
    if (phase !== "opening") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => {
      setPhase("gone");
      onEnter();
    }, reduce ? 50 : 1500);
    return () => window.clearTimeout(t);
  }, [phase, onEnter]);

  if (phase === "gone") return null;

  const enter = (withSound: boolean) => {
    if (withSound) void ambience.play();
    setPhase("opening");
  };

  return (
    <div className={`gate gate--${phase}`} role="dialog" aria-modal="true" aria-label="Entrada da Casa Aura">
      <div className="gate__light" aria-hidden="true" />
      <div className="gate__inner">
        <div className="gate__sign">
          <Logo />
        </div>

        <div className="gate__facade">
          <Eucalyptus className="gate__plant gate__plant--left" />
          <Eucalyptus className="gate__plant gate__plant--right" flip />

          <div className="gate__arch">
            <div className="gate__glow" aria-hidden="true" />
            <div className="gate__door gate__door--left">
              <span className="gate__handle" />
            </div>
            <div className="gate__door gate__door--right">
              <span className="gate__handle" />
            </div>
            <div className="gate__plaque">
              <span>aberto</span>
              <em>desde 2016</em>
            </div>
          </div>
          <div className="gate__step" />
          <div className="gate__mat">bem-vinda</div>
        </div>

        <p className="gate__copy">Chá servido, luz baixa e a trilha da casa tocando.</p>
        <div className="gate__actions">
          <button className="btn btn--primary btn--lg" onClick={() => enter(true)} autoFocus>
            Toque para entrar <span aria-hidden="true">♪</span>
          </button>
          <button className="link-quiet" onClick={() => enter(false)}>
            Entrar em silêncio
          </button>
        </div>
      </div>
    </div>
  );
}
