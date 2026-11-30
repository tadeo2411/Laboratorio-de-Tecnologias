import { sintomas } from '../../data/contenido'

function Sintomas() {
    return (
        <section className="seccion seccion--oscura" id="sintomas" aria-labelledby="sintomas-titulo">
            <div className="container">
                <h2 id="sintomas-titulo" className="seccion__titulo">¿Qué le pasa a tu vehículo?</h2>
                <p className="seccion__bajada">Buscá lo que estás notando y mirá por dónde empezamos.</p>
                <dl className="sintomas">
                    {sintomas.map((item) => (
                        <div className="sintomas__item" key={item.sintoma}>
                            <dt>{item.sintoma}</dt>
                            <dd>{item.revision}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
export default Sintomas
