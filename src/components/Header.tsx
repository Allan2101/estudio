import { useBooking } from "../state/booking";
import { ambience } from "../lib/ambience";
import { scrollToId, useAmbience, useScrollSpy } from "../lib/hooks";
import { IconCalendar, Logo } from "./art";

export const NAV = [
  { id: "rituais", label: "Rituais" },
  { id: "protocolo", label: "Protocolo" },
  { id: "boas-vindas", label: "Boas-vindas" },
  { id: "home-care", label: "Home care" },
  { id: "unidades", label: "Unidades" },
];

const NAV_IDS = NAV.map((n) => n.id);

export function Header() {
  const playing = useAmbience();
  const active = useScrollSpy(NAV_IDS);
  const { count, openWizard } = useBooking();

  return (
    <header className="header">
      <div className="header__bar container">
        <a
          href="#inicio"
          className="header__logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          aria-label="Casa Aura, voltar ao início"
        >
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Seções">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? "is-active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(n.id);
              }}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className={`sound${playing ? " is-on" : ""}`}
            onClick={() => ambience.toggle()}
            aria-pressed={playing}
            aria-label={playing ? "Pausar a trilha da casa" : "Tocar a trilha da casa"}
            title={playing ? "Pausar a trilha da casa" : "Tocar a trilha da casa"}
          >
            <span className="sound__bars" aria-hidden="true">
              <i /><i /><i /><i /><i />
            </span>
            <span className="sound__label">{playing ? "pausar" : "trilha"}</span>
          </button>

          <button className="bag" onClick={() => openWizard(0)} aria-label={`Minha reserva, ${count} itens`}>
            <IconCalendar />
            {count > 0 && <span className="bag__badge">{count}</span>}
          </button>

          <button className="btn btn--primary btn--sm header__cta" onClick={() => openWizard(0)}>
            Reservar
          </button>
        </div>
      </div>
    </header>
  );
}
