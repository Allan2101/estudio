import { useEffect, useMemo, useState } from "react";
import {
  PRODUCTS,
  PROFESSIONALS,
  SKIN_DIAGNOSIS,
  UNITS,
  WELCOME_DRINKS,
  drinkById,
  ritualById,
  unitById,
} from "../data/catalog";
import {
  brl,
  dayChip,
  longDate,
  maskPhone,
  minutes,
  phoneDigits,
  reservationCode,
  toIsoDate,
} from "../lib/format";
import { scrollToId, useEscape, useScrollLock } from "../lib/hooks";
import { buildIcs } from "../lib/ics";
import { newKey, useBooking } from "../state/booking";
import { DrinkArt, IconCheck, IconClose, Logo, PetalProgress, ProductArt } from "./art";

const STEPS = ["Ritual", "Dia & Hora", "Você", "Convite"];
const TIME_SLOTS = ["09:30", "10:30", "11:30", "14:00", "15:30", "17:00", "18:30"];

function buildOpenDates(count = 10) {
  const out: Date[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);
  while (out.length < count) {
    if (cursor.getDay() !== 1) {
      out.push(new Date(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return out;
}

export function BookingWizard() {
  const {
    state,
    lines,
    total,
    totalDuration,
    treatmentIds,
    add,
    remove,
    qty,
    clear,
    setDrink,
    patchDetails,
    closeWizard,
    setStep,
    showToast,
  } = useBooking();

  const [code, setCode] = useState(() => reservationCode());
  const [confirmed, setConfirmed] = useState(false);
  const [stepError, setStepError] = useState("");

  useScrollLock(state.wizardOpen);
  useEscape(state.wizardOpen, closeWizard);

  const openDates = useMemo(() => buildOpenDates(10), []);

  useEffect(() => {
    if (!state.wizardOpen) return;
    setStepError("");
    if (state.wizardStep === 1) {
      const patch: Partial<typeof state.details> = {};
      if (!state.details.unitId) patch.unitId = UNITS[0].id;
      if (!state.details.date) patch.date = toIsoDate(openDates[0]);
      if (!state.details.time) patch.time = TIME_SLOTS[1];
      if (Object.keys(patch).length > 0) patchDetails(patch);
    }
  }, [state.wizardOpen, state.wizardStep, state.details.unitId, state.details.date, state.details.time, openDates, patchDetails]);

  useEffect(() => {
    setConfirmed(false);
  }, [state.items.length, state.details.unitId, state.details.date, state.details.time]);

  if (!state.wizardOpen) return null;

  const selectedDrink = state.drinkId ? drinkById(state.drinkId) : undefined;
  const hasDiagnosis = state.items.some((i) => i.type === "diagnosis");
  const productIdsInCart = new Set(
    state.items.filter((i): i is Extract<typeof i, { type: "product" }> => i.type === "product").map((i) => i.productId),
  );

  const suggestedProducts =
    treatmentIds.length > 0
      ? PRODUCTS.filter(
          (p) => !productIdsInCart.has(p.id) && p.pairsWith.some((rid) => treatmentIds.includes(rid)),
        )
      : [];

  const selectedUnit = unitById(state.details.unitId) ?? UNITS[0];
  const selectedPro = PROFESSIONALS.find((p) => p.id === state.details.professionalId) ?? PROFESSIONALS[0];

  const jumpToSection = (id: string) => {
    closeWizard();
    window.setTimeout(() => scrollToId(id), 80);
  };

  const goToStep2 = () => {
    const unitId = state.details.unitId || UNITS[0].id;
    const date = state.details.date || toIsoDate(openDates[0]);
    const time = state.details.time || TIME_SLOTS[1];
    patchDetails({ unitId, date, time });
    setStepError("");
    setStep(2);
  };

  const goToStep3 = () => {
    if (state.details.name.trim().length < 2) {
      setStepError("Informe seu nome para preparar o convite.");
      return;
    }
    if (phoneDigits(state.details.phone).length < 10) {
      setStepError("Informe um WhatsApp válido com DDD.");
      return;
    }
    setStepError("");
    if (!code) setCode(reservationCode());
    setStep(3);
  };

  const donePetals = confirmed ? 4 : state.wizardStep;

  return (
    <div className="wizard" role="dialog" aria-modal="true" aria-label="Reserva Casa Aura">
      <div className="wizard__top">
        <div className="container wizard__top-inner">
          <Logo />

          <ol className="wizard__steps" aria-label="Etapas da reserva">
            {STEPS.map((label, idx) => {
              const isCurrent = idx === state.wizardStep;
              const isDone = idx < state.wizardStep || (idx === 3 && confirmed);
              const canClick = idx < state.wizardStep;
              return (
                <li
                  key={label}
                  className={`wizard__step${isCurrent ? " is-current" : ""}${isDone ? " is-done" : ""}`}
                >
                  <button
                    type="button"
                    disabled={!canClick}
                    onClick={() => canClick && setStep(idx)}
                  >
                    <span className="wizard__step-num">{isDone ? <IconCheck /> : idx + 1}</span>
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="wizard__top-right">
            <PetalProgress done={donePetals} />
            <button type="button" className="wizard__close" onClick={closeWizard} aria-label="Fechar reserva">
              <IconClose />
            </button>
          </div>
        </div>
      </div>

      <div className="wizard__body">
        <div className="container wizard__container">
          {state.wizardStep === 0 && (
            <div className="wizard__pane">
              <div className="wizard__head">
                <div>
                  <span className="eyebrow">Etapa 1</span>
                  <h2>Sua reserva</h2>
                </div>
                {lines.length > 0 && (
                  <button
                    type="button"
                    className="link-quiet"
                    onClick={() => {
                      clear();
                      setConfirmed(false);
                    }}
                  >
                    Limpar tudo
                  </button>
                )}
              </div>

              {lines.length === 0 ? (
                <div className="wizard__empty card">
                  <span className="script">Tudo começa no seu tempo</span>
                  <h3>Sua reserva ainda está vazia</h3>
                  <p className="muted">
                    Escolha um ritual completo ou combine um objetivo principal com um cuidado complementar.
                  </p>
                  <div className="wizard__empty-actions">
                    <button type="button" className="btn btn--primary" onClick={() => jumpToSection("rituais")}>
                      Ver os rituais
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={() => jumpToSection("protocolo")}>
                      Montar protocolo
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="cart-list">
                    {lines.map((l) => (
                      <li key={l.key} className="cart-item card">
                        <div className="cart-item__info">
                          <strong>{l.title}</strong>
                          <small>{l.subtitle}</small>
                          {l.duration > 0 && <span className="mono">{minutes(l.duration)}</span>}
                        </div>
                        <div className="cart-item__right">
                          {l.item.type === "product" && typeof l.qty === "number" && (
                            <div className="stepper">
                              <button type="button" aria-label="Diminuir" onClick={() => qty(l.key, -1)}>
                                −
                              </button>
                              <span>{l.qty}</span>
                              <button type="button" aria-label="Aumentar" onClick={() => qty(l.key, 1)}>
                                +
                              </button>
                            </div>
                          )}
                          <strong className="cart-item__price">
                            {l.price === 0 ? "Cortesia" : brl(l.price)}
                          </strong>
                          <button
                            type="button"
                            className="cart-item__remove"
                            onClick={() => remove(l.key)}
                            aria-label={`Remover ${l.title}`}
                          >
                            <IconClose />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {selectedDrink ? (
                    <div className="cart-drink card">
                      <DrinkArt drink={selectedDrink} />
                      <div className="cart-drink__info">
                        <span className="mono">BOAS-VINDAS · CORTESIA</span>
                        <strong>{selectedDrink.name}</strong>
                        <small>{selectedDrink.notes}</small>
                      </div>
                      <button type="button" className="link-quiet" onClick={() => setDrink(null)}>
                        Trocar
                      </button>
                    </div>
                  ) : (
                    <div className="upsell">
                      <h4>Escolha sua cortesia de boas-vindas</h4>
                      <div className="upsell__row">
                        {WELCOME_DRINKS.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            className="upsell__card"
                            onClick={() => setDrink(d.id)}
                          >
                            <DrinkArt drink={d} />
                            <strong>{d.name}</strong>
                            <small>{d.notes}</small>
                            <span className="upsell__cta">+ Escolher</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {!hasDiagnosis && (
                    <div className="diagnosis-box card">
                      <div>
                        <span className="mono">CORTESIA NA 1ª VISITA · 15 MIN</span>
                        <strong>{SKIN_DIAGNOSIS.name}</strong>
                        <small>{SKIN_DIAGNOSIS.detail}</small>
                      </div>
                      <button
                        type="button"
                        className="btn btn--ghost btn--sm"
                        onClick={() => add({ key: newKey(), type: "diagnosis" })}
                      >
                        + Incluir cortesia
                      </button>
                    </div>
                  )}

                  {suggestedProducts.length > 0 && (
                    <div className="upsell">
                      <h4>Prolongue o resultado em casa</h4>
                      <div className="upsell__row">
                        {suggestedProducts.map((p) => {
                          const matchedRitualId = p.pairsWith.find((rid) => treatmentIds.includes(rid));
                          const matchedName = matchedRitualId ? ritualById(matchedRitualId)?.name : "";
                          return (
                            <button
                              key={p.id}
                              type="button"
                              className="upsell__card"
                              onClick={() => add({ key: newKey(), type: "product", productId: p.id, qty: 1 })}
                            >
                              <ProductArt product={p} />
                              {matchedName && <span className="upsell__match">Indicado após {matchedName}</span>}
                              <strong>{p.name}</strong>
                              <small>{brl(p.price)}</small>
                              <span className="upsell__cta">+ Adicionar</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="wizard__summary card">
                    <div>
                      <span className="mono">
                        Duração estimada: {totalDuration > 0 ? minutes(totalDuration) : "Retirada na clínica"}
                      </span>
                      <strong>Total estimado: {brl(total)}</strong>
                    </div>
                    <div className="wizard__summary-actions">
                      <button type="button" className="btn btn--ghost" onClick={() => jumpToSection("rituais")}>
                        + Adicionar ritual
                      </button>
                      <button type="button" className="btn btn--primary btn--lg" onClick={() => setStep(1)}>
                        Escolher dia e hora →
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {state.wizardStep === 1 && (
            <div className="wizard__pane">
              <div className="wizard__head">
                <div>
                  <span className="eyebrow">Etapa 2</span>
                  <h2>Dia, horário e unidade</h2>
                </div>
              </div>

              <div className="schedule-block">
                <h3>Unidade</h3>
                <div className="unit-picks">
                  {UNITS.map((u) => {
                    const active = (state.details.unitId || UNITS[0].id) === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        className={`unit-pick${active ? " is-active" : ""}`}
                        onClick={() => patchDetails({ unitId: u.id })}
                      >
                        <strong>{u.name}</strong>
                        <small>{u.address}</small>
                        <span className="mono">{u.hours}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="schedule-block">
                <h3>Data</h3>
                <div className="date-chips">
                  {openDates.map((d) => {
                    const iso = toIsoDate(d);
                    const chip = dayChip(d);
                    const active = (state.details.date || toIsoDate(openDates[0])) === iso;
                    return (
                      <button
                        key={iso}
                        type="button"
                        className={`date-chip${active ? " is-active" : ""}`}
                        onClick={() => patchDetails({ date: iso })}
                      >
                        <span>{chip.weekday}</span>
                        <strong>{chip.day}</strong>
                        <small>{chip.month}</small>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="schedule-block">
                <h3>Horário</h3>
                <div className="time-slots">
                  {TIME_SLOTS.map((slot) => {
                    const active = (state.details.time || TIME_SLOTS[1]) === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        className={`time-slot${active ? " is-active" : ""}`}
                        onClick={() => patchDetails({ time: slot })}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="schedule-block">
                <h3>Especialista</h3>
                <div className="pro-grid">
                  {PROFESSIONALS.map((pro) => {
                    const active = state.details.professionalId === pro.id;
                    return (
                      <button
                        key={pro.id}
                        type="button"
                        className={`pro-pick${active ? " is-active" : ""}`}
                        onClick={() => patchDetails({ professionalId: pro.id })}
                      >
                        <strong>{pro.name}</strong>
                        <small>{pro.role}</small>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="wizard__nav">
                <button type="button" className="btn btn--ghost" onClick={() => setStep(0)}>
                  ← Voltar
                </button>
                <button type="button" className="btn btn--primary btn--lg" onClick={goToStep2}>
                  Continuar →
                </button>
              </div>
            </div>
          )}

          {state.wizardStep === 2 && (
            <div className="wizard__pane wizard__pane--narrow">
              <div className="wizard__head">
                <div>
                  <span className="eyebrow">Etapa 3</span>
                  <h2>Seus dados para o convite</h2>
                </div>
              </div>

              <div className="form-card card">
                <label className="field">
                  <span>Seu nome *</span>
                  <input
                    type="text"
                    value={state.details.name}
                    placeholder="Como gosta de ser chamada"
                    onChange={(e) => {
                      setStepError("");
                      patchDetails({ name: e.target.value });
                    }}
                  />
                </label>

                <label className="field">
                  <span>WhatsApp *</span>
                  <input
                    type="tel"
                    value={state.details.phone}
                    placeholder="(11) 99999-9999"
                    onChange={(e) => {
                      setStepError("");
                      patchDetails({ phone: maskPhone(e.target.value) });
                    }}
                  />
                </label>

                <label className="field">
                  <span>E-mail (opcional)</span>
                  <input
                    type="email"
                    value={state.details.email}
                    placeholder="voce@exemplo.com"
                    onChange={(e) => patchDetails({ email: e.target.value })}
                  />
                </label>

                <label className="check-field">
                  <input
                    type="checkbox"
                    checked={state.details.firstVisit}
                    onChange={(e) => patchDetails({ firstVisit: e.target.checked })}
                  />
                  <span>É minha primeira visita à Casa Aura</span>
                </label>

                <label className="field">
                  <span>Observações para a recepção</span>
                  <textarea
                    rows={2}
                    value={state.details.notes}
                    placeholder="Algum detalhe sobre pele sensível, horário ou preferência?"
                    onChange={(e) => patchDetails({ notes: e.target.value })}
                  />
                </label>

                {stepError && <p className="form-error">{stepError}</p>}
              </div>

              <div className="wizard__nav">
                <button type="button" className="btn btn--ghost" onClick={() => setStep(1)}>
                  ← Voltar
                </button>
                <button type="button" className="btn btn--primary btn--lg" onClick={goToStep3}>
                  Ver meu convite →
                </button>
              </div>
            </div>
          )}

          {state.wizardStep === 3 && (
            <div className="wizard__pane wizard__pane--narrow">
              <div className="invite-card">
                <div className="invite-card__inner">
                  <div className="invite-card__arch" aria-hidden="true">
                    <span />
                  </div>
                  <span className="mono invite-card__code">RESERVA #{code}</span>
                  <span className="script invite-card__sub">Convite de cuidado</span>
                  <h2>{state.details.name || "Convidada Casa Aura"}</h2>

                  <div className="invite-card__when">
                    <strong>
                      {state.details.date ? longDate(state.details.date) : ""} · {state.details.time}
                    </strong>
                    <span>
                      Unidade {selectedUnit.name} · {selectedUnit.address}
                    </span>
                    <small>Especialista: {selectedPro.name}</small>
                  </div>

                  <div className="invite-card__rule" />

                  <ul className="invite-card__items">
                    {lines.map((l) => (
                      <li key={l.key}>
                        <span>
                          {l.title}
                          {l.item.type === "product" && l.qty ? ` (×${l.qty})` : ""}
                        </span>
                        <strong>{l.price === 0 ? "Cortesia" : brl(l.price)}</strong>
                      </li>
                    ))}
                    {selectedDrink && (
                      <li>
                        <span>Boas-vindas · {selectedDrink.name}</span>
                        <strong>Cortesia</strong>
                      </li>
                    )}
                  </ul>

                  <div className="invite-card__total">
                    <span>Total previsto na clínica</span>
                    <strong>{brl(total)}</strong>
                  </div>

                  {state.details.notes && <p className="invite-card__note">“{state.details.notes}”</p>}

                  <p className="invite-card__closing">Chegue 10 minutos antes — o chá estará pronto.</p>
                </div>
              </div>

              <div className="invite-actions">
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() =>
                    buildIcs({
                      code,
                      details: state.details,
                      lines,
                      duration: totalDuration,
                      address: selectedUnit.address,
                      unitName: selectedUnit.name,
                      drink: selectedDrink?.name,
                    })
                  }
                >
                  Salvar na agenda (.ics)
                </button>
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  onClick={() => {
                    setConfirmed(true);
                    showToast({
                      title: "Reserva confirmada 🌿",
                      body: `Código ${code} · Projeto vitrine (nenhum dado enviado).`,
                    });
                  }}
                >
                  {confirmed ? "Reserva confirmada ✓" : "Confirmar reserva"}
                </button>
              </div>

              <div className="invite-back">
                <button type="button" className="link-quiet" onClick={closeWizard}>
                  Voltar ao site
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
