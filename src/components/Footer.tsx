import { scrollToId } from "../lib/hooks";
import { Logo } from "./art";
import { NAV } from "./Header";

export function Footer() {
  return (
    <footer className="footer">
      <div className="linen-divider" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>
            Desde 2016 cuidando da pele com ciência, luz baixa e tempo de sobra. Um refúgio de estética facial e spa
            avançado em São Paulo.
          </p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(n.id);
                  }}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Funcionamento</h4>
          <p>Terça a Sábado · 8h às 21h</p>
          <p>Domingo (Higienópolis) · 10h às 19h</p>
          <p className="mono">contato@casaaura.exemplo</p>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>Projeto de exibição · Casa Aura é uma marca fictícia · Site por Alpha Solution</span>
        </div>
      </div>
    </footer>
  );
}
