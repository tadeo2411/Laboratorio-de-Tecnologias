import { preguntas } from '../../data/contenido'

function Faq() {
    return (
        <section className="seccion seccion--clara faq" id="faq" aria-labelledby="faq-titulo">
            <div className="container">
                <div className="row g-4 g-lg-5">
                    <div className="col-lg-4">
                        <h2 id="faq-titulo" className="seccion__titulo">Preguntas frecuentes</h2>
                        <p className="seccion__bajada">Lo que conviene saber antes de traer el vehículo.</p>
                    </div>
                    <div className="col-lg-8">
                        <div className="accordion accordion-flush" id="faqPreguntas">
                            {preguntas.map((item, indice) => (
                                <div className="accordion-item" key={item.pregunta}>
                                    <h3 className="accordion-header">
                                        <button
                                            className="accordion-button collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#faq-respuesta-${indice}`}
                                            aria-expanded="false"
                                            aria-controls={`faq-respuesta-${indice}`}
                                        >
                                            {item.pregunta}
                                        </button>
                                    </h3>
                                    <div id={`faq-respuesta-${indice}`} className="accordion-collapse collapse" data-bs-parent="#faqPreguntas">
                                        <div className="accordion-body">{item.respuesta}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Faq
