import { familias } from '../../data/contenido'

function Servicios() {
    return (
        <section className="seccion seccion--clara" id="servicios" aria-labelledby="servicios-titulo">
            <div className="container">
                <h2 id="servicios-titulo" className="seccion__titulo">Qué hacemos</h2>
                <p className="seccion__bajada">Atendemos todo tipo de autos, camionetas y también camiones.</p>

                {familias.map((familia, indice) => (
                    <article
                        className={`row align-items-center g-4 g-lg-5 familia ${indice % 2 === 1 ? 'flex-lg-row-reverse' : ''}`}
                        key={familia.titulo}
                    >
                        <div className="col-lg-6">
                            <img className="familia__foto" src={familia.foto} alt={familia.alt} loading="lazy" width="900" height="675" />
                        </div>
                        <div className="col-lg-6">
                            <h3 className="familia__titulo">{familia.titulo}</h3>
                            <p className="familia__texto">{familia.texto}</p>
                            <ul className="familia__lista">
                                {familia.items.map((item) => <li key={item}>{item}</li>)}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
export default Servicios
