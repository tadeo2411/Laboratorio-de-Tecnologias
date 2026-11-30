import { MENSAJE_CONSULTA, urlWhatsApp } from '../constantes/contacto.js'
import Servicios from '../../assets/icons/trabajosIcono.svg?react'
import Fotos from '../../assets/icons/fotosIcono.svg?react'
import WhatsApp from '../../assets/icons/whatsappIcono.svg?react'
import Preguntas from '../../assets/icons/preguntasIcono.svg?react'
import Ubicacion from '../../assets/icons/ubicacionIcono.svg?react'

function BarraLanding() {
    return (
        <nav className="barra-landing" aria-label="Secciones">
            <ul className="barra-landing__lista">
                <li><a className="barra-landing__enlace" href="#servicios"><Servicios aria-hidden="true" />Servicios</a></li>
                <li><a className="barra-landing__enlace" href="#trabajos"><Fotos aria-hidden="true" />Trabajos</a></li>
                <li>
                    <a
                        className="barra-landing__enlace barra-landing__enlace--whatsapp"
                        href={urlWhatsApp(MENSAJE_CONSULTA)}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <WhatsApp aria-hidden="true" />WhatsApp
                        <span className="visually-hidden"> (se abre en una pestaña nueva)</span>
                    </a>
                </li>
                <li><a className="barra-landing__enlace" href="#faq"><Preguntas aria-hidden="true" />Preguntas</a></li>
                <li><a className="barra-landing__enlace" href="#contacto"><Ubicacion aria-hidden="true" />Contacto</a></li>
            </ul>
        </nav>
    )
}

export default BarraLanding
