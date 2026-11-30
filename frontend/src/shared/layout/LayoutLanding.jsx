import Footer from './Footer.jsx'
import NavBarLanding from './NavBarLanding.jsx'
import BarraLanding from './BarraLanding.jsx'
import { Outlet } from 'react-router'
import './landing.css'

function LayoutLanding() {
    return (
        <div className="layout-landing">
            <a className="visually-hidden-focusable landing-saltar" href="#contenido">Saltar al contenido</a>
            <NavBarLanding />

            <main id="contenido" className="landing-main">
                <Outlet />
            </main>

            <Footer />

            <BarraLanding />
        </div>
    )
}
export default LayoutLanding
