import { useEffect, useState } from "react";
import { COMPLEMENTS, COMPLEMENT_DISCOUNT, RITUALS, ritualById, complementById } from "../data/catalog";
import { brl, minutes } from "../lib/format";
import { newKey, protocolDuration, protocolPrice, useBooking } from "../state/booking";
import { FaceMap } from "./art";
import { SectionHeading } from "./SectionHeading";

const RECEPTION = 10;
const DIAGNOSIS = 10;
const FINISH = 5;

export function ProtocolBuilder() {
  const { state, presetMain, add } = useBooking();
  const [mainId, setMainId] = useState(RITUALS[1].id);
  const [compId, setCompId] = useState(COMPLEMENTS[0].id);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (state.presetMainRitual) {
      setMainId(state.presetMainRitual);
      setFlash(true);
      presetMain(null);
      const t = window.setTimeout(() => setFlash(false), 1600);
      return () => window.clearTimeout(t);
    }
  }, [state.presetMainRitual, presetMain]);

  const main = ritualById(mainId) ?? RITUALS[0];
  const comp = complementById(compId) ?? COMPLEMENTS[0];
  const total = protocolPrice(main.id, comp.id);
  const fullPrice = main.price + comp.price;
  const sessionTime = protocolDuration(main.id, comp.id);
  const visitTime = RECEPTION + DIAGNOSIS + sessionTime + FINISH;

  const timeline = [
    { label: "Recepção & chá", time: RECEPTION, tone: "neutral" },
    { label: "Diagnóstico de pele", time: DIAGNOSIS, tone: "neutral" },
    { label: main.name, time: main.duration, tone: "primary" },
    { label: comp.name, time: comp.duration, tone: "secondary" },
    { label: "Finalização & FPS", time: FINISH, tone: "neutral" },
  ];

  return (
    <section id="protocolo" className="section protocol">
      <div className="container">
        <SectionHeading
          eyebrow="Monte seu protocolo"
          title="Um objetivo, um complemento,"
          accent="do seu jeito"
          lead={`Escolha o cuidado principal e um complementar e veja seu atendimento ganhar forma. O complementar sai com ${Math.round(
            COMPLEMENT_DISCOUNT * 100,
          )}% off.`}
        />

        <div className="protocol__grid">
          <div className="protocol__col" data-reveal>
            <h3 className="script protocol__col-title">Objetivo principal</h3>
            <ul className="pick-list" role="radiogroup" aria-label="Objetivo principal">
              {RITUALS.map((r) => (
                <li key={r.id}>
                  <button
                    role="radio"
                    aria-checked={r.id === mainId}
                    className={`pick${r.id === mainId ? " is-active" : ""}`}
                    onClick={() => setMainId(r.id)}
                  >
                    <span className="pick__swatch pick__swatch--primary" />
                    <span className="pick__text">
                      <strong>{r.goal}</strong>
                      <small>{r.name}</small>
                    </span>
                    <span className="pick__price">{brl(r.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={`protocol__preview card${flash ? " is-flash" : ""}`} data-reveal>
            <div className="protocol__map">
              <FaceMap primary={main.zones} secondary={comp.zones} pulseKey={`${main.id}-${comp.id}`} />
              <div className="legend">
                <span><i className="legend__dot legend__dot--primary" />{main.goal}</span>
                <span><i className="legend__dot legend__dot--secondary" />{comp.name}</span>
              </div>
              {flash && <span className="protocol__flash">Perfeito para combinar ✨</span>}
            </div>

            <ol className="timeline" aria-label="Como será seu atendimento">
              {timeline.map((t) => (
                <li key={t.label} className={`timeline__step timeline__step--${t.tone}`} style={{ flexGrow: t.time }}>
                  <span className="timeline__bar" />
                  <span className="timeline__label">
                    {t.label}
                    <small>{minutes(t.time)}</small>
                  </span>
                </li>
              ))}
            </ol>

            <div className="protocol__summary">
              <div>
                <span className="mono">Sua visita · {minutes(visitTime)}</span>
                <p>
                  {main.name} <em>+</em> {comp.name}
                </p>
                <small className="muted">Com {main.specialist.toLowerCase()}</small>
              </div>
              <div className="protocol__price">
                <s>{brl(fullPrice)}</s>
                <strong>{brl(total)}</strong>
              </div>
            </div>
            <button
              className="btn btn--primary btn--block btn--lg"
              onClick={() =>
                add(
                  { key: newKey(), type: "protocol", ritualId: main.id, complementId: comp.id },
                  { title: "Protocolo montado ✨", body: `${main.name} + ${comp.name}`, actions: true },
                )
              }
            >
              Adicionar à reserva
            </button>
          </div>

          <div className="protocol__col" data-reveal>
            <h3 className="script protocol__col-title">Cuidado complementar</h3>
            <ul className="pick-list" role="radiogroup" aria-label="Cuidado complementar">
              {COMPLEMENTS.map((c) => (
                <li key={c.id}>
                  <button
                    role="radio"
                    aria-checked={c.id === compId}
                    className={`pick${c.id === compId ? " is-active" : ""}`}
                    onClick={() => setCompId(c.id)}
                  >
                    <span className="pick__swatch pick__swatch--secondary" />
                    <span className="pick__text">
                      <strong>{c.name}</strong>
                      <small>
                        {c.detail} · {minutes(c.duration)}
                      </small>
                    </span>
                    <span className="pick__price">
                      <s>{brl(c.price)}</s>
                      {brl(c.price * (1 - COMPLEMENT_DISCOUNT))}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
