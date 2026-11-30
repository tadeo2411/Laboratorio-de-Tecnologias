import { DIRECCION, HORARIO, MENSAJE_CONSULTA, urlWhatsApp } from '../../../../shared/constantes/contacto'

function Inicio() {
    return (
        <section className="hero seccion--oscura" id="inicio" aria-labelledby="inicio-titulo">
            <div className="hero__texto">
                <h1 id="inicio-titulo" className="hero__titulo">
                    Mecánica e inyección <span className="hero__destacado">en San Luis</span>
                </h1>
                <p className="hero__bajada">
                    Más de 3 años arreglando autos y camiones. Diagnóstico computarizado,
                    mecánica general y potenciación.
                </p>
                <a
                    className="boton boton--principal hero__boton"
                    href={urlWhatsApp(MENSAJE_CONSULTA)}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Escribinos por WhatsApp
                    <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                </a>
                <p className="hero__datos">
                    <strong>Atendemos con y sin turno. Si es una urgencia, vení directo.</strong>
                    <span>{DIRECCION}</span>
                    <span>{HORARIO}</span>
                </p>
            </div>
            <div className="hero__marco">
                <img
                    className="hero__foto"
                    src="/images/landing/hero.webp"
                    alt="Dos mecánicos del taller trabajando sobre el motor de una camioneta"
                    width="1400"
                    height="1050"
                    fetchPriority="high"
                />
            </div>
        </section>
    )
}
export default Inicio
