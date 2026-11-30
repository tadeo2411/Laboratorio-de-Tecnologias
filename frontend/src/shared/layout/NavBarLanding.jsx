import "../compartido.css"

const enlaces = [
    { destino: '#servicios', texto: 'Servicios' },
    { destino: '#taller', texto: 'El taller' },
    { destino: '#trabajos', texto: 'Trabajos' },
    { destino: '#faq', texto: 'Preguntas' },
    { destino: '#contacto', texto: 'Contacto' }
]

function NavBarLanding() {
    return (
        <header className="navbar-landing">
            <div className="navbar-landing__contenido">
                <a className="navbar-landing__marca" href="#inicio">
                    <img
                        className="navbar-landing__logo"
                        src="/images/landing/logo.webp"
                        alt="303 Mecánica e Inyección, ir al inicio"
                        width="360"
                        height="139"
                    />
                </a>

                <nav className="navbar-landing__nav" aria-label="Principal">
                    <ul className="navbar-landing__menu">
                        {enlaces.map((enlace) => (
                            <li key={enlace.destino}>
                                <a className="navbar-landing__enlace" href={enlace.destino}>{enlace.texto}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default NavBarLanding
