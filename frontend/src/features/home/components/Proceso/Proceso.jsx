import { pasos } from '../../data/contenido'
import { GARANTIA, MEDIOS_DE_PAGO } from '../../../../shared/constantes/contacto'

function Proceso() {
    return (
        <section className="seccion seccion--clara" id="proceso" aria-labelledby="proceso-titulo">
            <div className="container">
                <h2 id="proceso-titulo" className="seccion__titulo">Cómo trabajamos</h2>
                <ol className="pasos">
                    {pasos.map((paso) => (
                        <li className="pasos__item" key={paso.titulo}>
                            <h3 className="pasos__titulo">{paso.titulo}</h3>
                            <p className="pasos__texto">{paso.texto}</p>
                        </li>
                    ))}
                </ol>
                <p className="condiciones">
                    <span><strong>Garantía:</strong> {GARANTIA}</span>
                    <span><strong>Pagos:</strong> {MEDIOS_DE_PAGO.toLowerCase()}</span>
                </p>
            </div>
        </section>
    )
}
export default Proceso
