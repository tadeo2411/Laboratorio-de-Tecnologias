function Footer() {
    return (
        <footer className="footer-landing">
            <img className="footer-landing__logo" src="/images/landing/logo.webp" alt="303 Mecánica e Inyección" width="360" height="139" loading="lazy" />
            <p className="footer-landing__texto">© {new Date().getFullYear()} 303 Mecánica e Inyección. Todos los derechos reservados.</p>
        </footer>
    )
}

export default Footer
