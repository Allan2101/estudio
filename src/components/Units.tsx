import { UNITS } from "../data/catalog";
import { useBooking } from "../state/booking";
import { Facade } from "./art";
import { SectionHeading } from "./SectionHeading";

export function Units() {
  const { hasTreatment, patchDetails, showToast, openWizard } = useBooking();

  return (
    <section id="unidades" className="section units">
      <div className="container">
        <SectionHeading
          eyebrow="Unidades"
          title="A mesma calma em"
          accent="três endereços"
          lead="Ambientes pensados com luz natural, vidro canelado e salas silenciosas em São Paulo."
        />

        <div className="units__grid">
          {UNITS.map((u) => (
            <article key={u.id} className="unit-card card" data-reveal>
              <div className="unit-card__facade">
                <Facade name={u.name} tone={u.tone} />
              </div>
              <div className="unit-card__body">
                <h3>{u.name}</h3>
                <p className="unit-card__addr">{u.address}</p>
                <dl className="unit-card__meta">
                  <div>
                    <dt>Horários</dt>
                    <dd>{u.hours}</dd>
                  </div>
                  <div>
                    <dt>Telefone</dt>
                    <dd className="mono">{u.phone}</dd>
                  </div>
                </dl>
                <div className="unit-card__actions">
                  <a href={u.maps} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                    Como chegar
                  </a>
                  <button
                    className="btn btn--primary btn--sm"
                    onClick={() => {
                      patchDetails({ unitId: u.id });
                      showToast({ title: `Unidade ${u.name} selecionada`, body: u.address });
                      openWizard(hasTreatment ? 1 : 0);
                    }}
                  >
                    Agendar nesta unidade
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
