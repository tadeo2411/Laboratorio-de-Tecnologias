import { trabajos } from '../../data/contenido'

function Trabajos() {
    return (
        <section className="seccion seccion--oscura seccion--pegada" id="trabajos" aria-labelledby="trabajos-titulo">
            <div className="container">
                <h2 id="trabajos-titulo" className="seccion__titulo">Trabajos en el taller</h2>
                <div className="galeria">
                    {trabajos.map((trabajo) => (
                        <figure className="galeria__item" key={trabajo.foto}>
                            <img src={trabajo.foto} alt="" loading="lazy" width={trabajo.ancho} height={trabajo.alto} />
                            <figcaption>{trabajo.pie}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    )
}
export default Trabajos
