import { WELCOME_DRINKS } from "../data/catalog";
import { useBooking } from "../state/booking";
import { DrinkArt, IconCheck } from "./art";
import { SectionHeading } from "./SectionHeading";

export function WelcomeTray() {
  const { state, setDrink, showToast } = useBooking();

  return (
    <section id="boas-vindas" className="section welcome">
      <div className="container">
        <SectionHeading
          eyebrow="Boas-vindas"
          title="O que preparamos"
          accent="para a sua chegada"
          lead="Cortesia da casa. Escolha antes mesmo de sair e encontre pronto na recepção."
        />

        <div className="tray" data-reveal>
          <div className="tray__rail" aria-hidden="true">
            <span className="mono">BANDEJA DE BOAS-VINDAS · CORTESIA</span>
          </div>
          <div className="tray__grid">
            {WELCOME_DRINKS.map((d) => {
              const selected = state.drinkId === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={selected}
                  className={`drink-card${selected ? " is-selected" : ""}`}
                  onClick={() => {
                    if (selected) {
                      setDrink(null);
                      showToast({ title: "Bebida removida", body: "Você pode escolher outra a qualquer momento." });
                    } else {
                      setDrink(d.id);
                      showToast({ title: "Boas-vindas reservadas ☕", body: `${d.name} estará te esperando.` });
                    }
                  }}
                >
                  <span className="drink-card__badge">
                    {selected ? (
                      <>
                        <IconCheck /> Selecionado
                      </>
                    ) : (
                      "Cortesia"
                    )}
                  </span>
                  <DrinkArt drink={d} />
                  <strong>{d.name}</strong>
                  <small>{d.notes}</small>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
