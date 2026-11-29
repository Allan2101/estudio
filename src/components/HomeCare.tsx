import { PRODUCTS, ritualById, type Product } from "../data/catalog";
import { brl } from "../lib/format";
import { newKey, useBooking } from "../state/booking";
import { ProductArt } from "./art";
import { Modal, useModal } from "./Modal";
import { SectionHeading } from "./SectionHeading";

export function HomeCare() {
  const { treatmentIds, add } = useBooking();
  const modal = useModal<Product>();

  return (
    <section id="home-care" className="section home-care">
      <div className="container">
        <SectionHeading
          eyebrow="Home care"
          title="Para prolongar"
          accent="o ritual em casa"
          lead="Fórmulas limpas escolhidas pela nossa equipe — cada uma indicada para acompanhar um protocolo."
        />

        <div className="shelf" data-reveal>
          <div className="shelf__grid">
            {PRODUCTS.map((p) => {
              const paired = p.pairsWith.some((id) => treatmentIds.includes(id));
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`product-card${paired ? " is-paired" : ""}`}
                  onClick={() => modal.open(p)}
                >
                  {paired && <span className="product-card__match">Indicado para sua reserva</span>}
                  <div className="product-card__art">
                    <ProductArt product={p} />
                  </div>
                  <div className="product-card__meta">
                    <span className="mono">{p.size}</span>
                    <strong>{p.name}</strong>
                    <small>{p.detail}</small>
                  </div>
                  <span className="product-card__price">{brl(p.price)}</span>
                </button>
              );
            })}
          </div>
          <div className="shelf__ledge" aria-hidden="true" />
        </div>
      </div>

      <Modal open={!!modal.item} onClose={modal.close} labelledBy="homecare-modal-title" className="product-modal">
        {modal.item && (
          <>
            <div className="product-modal__top">
              <div className="product-modal__art">
                <ProductArt product={modal.item} />
              </div>
              <div>
                <span className="mono">{modal.item.size}</span>
                <h3 id="homecare-modal-title">{modal.item.name}</h3>
                <p className="muted">{modal.item.detail}</p>
                <strong className="product-modal__price">{brl(modal.item.price)}</strong>
              </div>
            </div>

            <div className="pairing">
              <span className="pairing__label">Indicado após:</span>
              <div className="pairing__tags">
                {modal.item.pairsWith.map((rid) => {
                  const r = ritualById(rid);
                  if (!r) return null;
                  return (
                    <span key={rid} className="pairing__tag">
                      {r.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <button
              className="btn btn--primary btn--block btn--lg"
              onClick={() => {
                const p = modal.item!;
                add(
                  { key: newKey(), type: "product", productId: p.id, qty: 1 },
                  { title: "Home care na reserva ✨", body: p.name, actions: true },
                );
                modal.close();
              }}
            >
              Adicionar à reserva · {brl(modal.item.price)}
            </button>
          </>
        )}
      </Modal>
    </section>
  );
}
