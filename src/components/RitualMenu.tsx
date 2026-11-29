import { useCallback, useEffect, useRef, useState } from "react";
import { RITUALS, SESSION_OPTIONS, ZONE_LABEL, type Ritual } from "../data/catalog";
import { brl, minutes } from "../lib/format";
import { scrollToId } from "../lib/hooks";
import { newKey, useBooking } from "../state/booking";
import { FaceMap } from "./art";
import { Modal } from "./Modal";
import { SectionHeading } from "./SectionHeading";

function Comfort({ level }: { level: number }) {
  return (
    <span className="comfort" aria-label={`Conforto ${level} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <i key={i} className={i < level ? "is-on" : undefined} />
      ))}
    </span>
  );
}

export function RitualMenu() {
  const [index, setIndex] = useState(0);
  const [modalRitual, setModalRitual] = useState<Ritual | null>(null);
  const { presetMain } = useBooking();
  const listRef = useRef<HTMLOListElement>(null);
  const ritual = RITUALS[index];

  const move = useCallback((delta: number) => {
    setIndex((i) => (i + delta + RITUALS.length) % RITUALS.length);
  }, []);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [index]);

  return (
    <section id="rituais" className="section rituals">
      <div className="container">
        <SectionHeading
          eyebrow="Rituais"
          title="Escolha seu"
          accent="ritual"
          align="left"
          lead={
            <span className="hint">
              <span className="hint__key">↑ ↓</span> Navegue pelos rituais e veja no rosto onde cada um age
            </span>
          }
        />

        <div className="rituals__grid">
          <div className="rituals__list-wrap" data-reveal>
            <div className="rituals__counter">
              <span>{String(index + 1).padStart(2, "0")}</span> / {String(RITUALS.length).padStart(2, "0")}
            </div>
            <ol
              className="rituals__list"
              ref={listRef}
              role="listbox"
              aria-label="Rituais"
              aria-activedescendant={`ritual-${ritual.id}`}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  move(1);
                }
                if (e.key === "ArrowUp") {
                  e.preventDefault();
                  move(-1);
                }
              }}
            >
              {RITUALS.map((r, i) => (
                <li
                  key={r.id}
                  id={`ritual-${r.id}`}
                  role="option"
                  aria-selected={i === index}
                  data-index={i}
                  className={i === index ? "is-active" : undefined}
                  onClick={() => setIndex(i)}
                >
                  <span className="rituals__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rituals__name">
                    {r.name}
                    <em>{r.tagline}</em>
                  </span>
                  <span className="rituals__dots" aria-hidden="true" />
                  <span className="rituals__price">{brl(r.price)}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rituals__stage" data-reveal>
            <div className="rituals__halo" aria-hidden="true" />
            <FaceMap primary={ritual.zones} pulseKey={ritual.id} className="rituals__face" />
            {ritual.tags.map((tag, i) => (
              <span key={`${ritual.id}-${tag}`} className={`float-tag float-tag--${i}`}>
                <i />
                {tag}
              </span>
            ))}
            <div className="rituals__zones">
              {ritual.zones.slice(0, 4).map((z) => (
                <span key={z}>{ZONE_LABEL[z]}</span>
              ))}
              {ritual.zones.length > 4 && <span>+{ritual.zones.length - 4}</span>}
            </div>
          </div>

          <article className="rituals__card card" data-reveal>
            <span className="script">{ritual.tagline}</span>
            <h3>{ritual.name}</h3>
            <p>{ritual.description}</p>
            <dl className="rituals__facts">
              <div>
                <dt>Duração</dt>
                <dd>{minutes(ritual.duration)}</dd>
              </div>
              <div>
                <dt>Conforto</dt>
                <dd>
                  <Comfort level={ritual.comfort} />
                </dd>
              </div>
              <div>
                <dt>Pós</dt>
                <dd>{ritual.downtime}</dd>
              </div>
              <div>
                <dt>Com</dt>
                <dd>{ritual.specialist}</dd>
              </div>
            </dl>
            <div className="price-grid">
              {SESSION_OPTIONS.map((o) => (
                <div key={o.id}>
                  <span>{o.label.replace("Pacote ", "")}</span>
                  <strong>{brl(Math.round(ritual.price * o.multiplier))}</strong>
                </div>
              ))}
            </div>
            <div className="rituals__actions">
              <button className="btn btn--primary" onClick={() => setModalRitual(ritual)}>
                Reservar este ritual
              </button>
              <button
                className="btn btn--ghost"
                onClick={() => {
                  presetMain(ritual.id);
                  scrollToId("protocolo");
                }}
              >
                Combinar
              </button>
            </div>
          </article>
        </div>
      </div>

      <RitualModal ritual={modalRitual} onClose={() => setModalRitual(null)} />
    </section>
  );
}

export function RitualModal({ ritual, onClose }: { ritual: Ritual | null; onClose: () => void }) {
  const { add } = useBooking();
  const [sessionId, setSessionId] = useState(SESSION_OPTIONS[0].id);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (ritual) {
      setSessionId(SESSION_OPTIONS[0].id);
      setNotes("");
    }
  }, [ritual]);

  if (!ritual) return null;
  const session = SESSION_OPTIONS.find((o) => o.id === sessionId) ?? SESSION_OPTIONS[0];
  const price = Math.round(ritual.price * session.multiplier);

  return (
    <Modal open={!!ritual} onClose={onClose} labelledBy="ritual-modal-title" className="ritual-modal">
      <span className="script">{ritual.tagline}</span>
      <h3 id="ritual-modal-title">{ritual.name}</h3>
      <p className="muted">
        {minutes(ritual.duration)} · {ritual.specialist} · {ritual.downtime}
      </p>

      <fieldset className="choice-list">
        <legend>Como você quer fazer?</legend>
        {SESSION_OPTIONS.map((o) => (
          <label key={o.id} className={`choice${o.id === sessionId ? " is-active" : ""}`}>
            <input
              type="radio"
              name="session"
              value={o.id}
              checked={o.id === sessionId}
              onChange={() => setSessionId(o.id)}
            />
            <span className="choice__main">
              <strong>{o.label}</strong>
              <small>{o.detail}</small>
            </span>
            <span className="choice__price">{brl(Math.round(ritual.price * o.multiplier))}</span>
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>Alguma sensibilidade, alergia ou pedido especial?</span>
        <textarea
          rows={2}
          maxLength={140}
          value={notes}
          placeholder="Ex.: pele sensível ao redor dos olhos, prefiro óleos sem fragrância…"
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>

      <button
        className="btn btn--primary btn--block btn--lg"
        onClick={() => {
          add(
            { key: newKey(), type: "ritual", ritualId: ritual.id, sessionId, notes: notes.trim() },
            { title: "Ritual reservado 🌿", body: `${ritual.name} · ${session.label}`, actions: true },
          );
          onClose();
        }}
      >
        Adicionar à reserva · {brl(price)}
      </button>
    </Modal>
  );
}
