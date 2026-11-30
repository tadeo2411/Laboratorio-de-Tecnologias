import { DIRECCION, HORARIO, TELEFONO, MAIL, URL_COMO_LLEGAR, MENSAJE_CONSULTA, urlWhatsApp } from '../../../../shared/constantes/contacto'
import WhatsApp from '../../../../assets/icons/whatsappIcono.svg?react'

const MAPA_URL =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3334.9611328489304!2d-66.3035062!3d-33.2936798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d43f19678983d9%3A0x49964d82776106b9!2s303%20mec%C3%A1nica-inyecci%C3%B3n!5e0!3m2!1ses-419!2sar!4v1788966364859!5m2!1ses-419!2sar'

function Mapa() {
    return (
        <section className="seccion seccion--oscura" id="contacto" aria-labelledby="contacto-titulo">
            <div className="container">
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="col-lg-5">
                        <h2 id="contacto-titulo" className="seccion__titulo">Dónde estamos</h2>
                        <address className="contacto">
                            <dl>
                                <dt>Dirección</dt>
                                <dd>{DIRECCION}</dd>
                                <dt>Horario</dt>
                                <dd>{HORARIO}</dd>
                                <dt>Teléfono</dt>
                                <dd className="contacto__telefono">
                                    <a href={`tel:${TELEFONO.replace(/[^+\d]/g, '')}`}>{TELEFONO}</a>
                                    <a
                                        className="contacto__whatsapp"
                                        href={urlWhatsApp(MENSAJE_CONSULTA)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <WhatsApp aria-hidden="true" />
                                        <span className="visually-hidden">Escribir por WhatsApp (se abre en una pestaña nueva)</span>
                                    </a>
                                </dd>
                                <dt>Correo</dt>
                                <dd><a href={`mailto:${MAIL}`}>{MAIL}</a></dd>
                            </dl>
                        </address>
                        <a className="boton boton--secundario" href={URL_COMO_LLEGAR} target="_blank" rel="noopener noreferrer">
                            Cómo llegar
                            <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                        </a>
                    </div>
                    <div className="col-lg-7">
                        <iframe
                            className="contacto__mapa"
                            src={MAPA_URL}
                            title="Ubicación de 303 Mecánica e Inyección"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Mapa
