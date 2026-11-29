import { scrollToId } from "../lib/hooks";
import { Eucalyptus, FaceMap, Seal } from "./art";

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__grid">
        <div className="hero__copy" data-reveal>
          <span className="stamp">Estética facial · spa avançado · desde 2016</span>
          <h1>
            Pele que respira, <em>tempo</em> que desacelera.
          </h1>
          <p className="hero__lead">
            Rituais faciais com tecnologia de ponta e mãos que não têm pressa. Escolha seu cuidado, monte o
            protocolo do seu jeito e chegue com o chá já servido.
          </p>
          <div className="hero__ctas">
            <button className="btn btn--primary btn--lg" onClick={() => scrollToId("protocolo")}>
              Montar meu protocolo
            </button>
            <button className="btn btn--ghost btn--lg" onClick={() => scrollToId("rituais")}>
              Ver os rituais
            </button>
          </div>
          <ul className="hero__metrics">
            <li>
              <strong>60–120 min</strong>
              <span>rituais sem pressa</span>
            </li>
            <li>
              <strong>4,9 ★</strong>
              <span>2.300 avaliações</span>
            </li>
            <li>
              <strong>12</strong>
              <span>tecnologias de ponta</span>
            </li>
          </ul>
        </div>

        <div className="hero__art" data-reveal>
          <div className="hero__arch">
            <div className="hero__flutes" aria-hidden="true" />
            <div className="hero__steam" aria-hidden="true">
              <span /><span /><span />
            </div>
            <FaceMap primary={["testa", "macas", "queixo"]} secondary={["olhos"]} className="hero__face" />
          </div>
          <Eucalyptus className="hero__leaf hero__leaf--left" />
          <Eucalyptus className="hero__leaf hero__leaf--right" flip />
          <Seal text="ESTÉTICA FACIAL · SPA AVANÇADO · DESDE 2016 · " className="hero__seal" />
          <div className="hero__float hero__float--a">
            <i /> LED âmbar
          </div>
          <div className="hero__float hero__float--b">
            <i /> Zero pressa
          </div>
        </div>
      </div>
      <div className="linen-divider" aria-hidden="true" />
    </section>
  );
}
