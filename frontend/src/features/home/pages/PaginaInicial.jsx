import { useEffect } from 'react'
import Inicio from '../components/Inicio/Inicio'
import Servicios from '../components/Servicios/Servicios'
import Sintomas from '../components/Sintomas/Sintomas'
import Proceso from '../components/Proceso/Proceso'
import Taller from '../components/Taller/Taller'
import Trabajos from '../components/Trabajos/Trabajos'
import Faq from '../components/FAQ/Faq'
import Mapa from '../components/Mapa/Mapa'
import './PaginaInicial.css'

function PaginaInicial() {
    useEffect(() => {
        const id = window.location.hash.slice(1)
        if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    }, [])

    return (
        <>
            <Inicio />
            <Servicios />
            <Sintomas />
            <Proceso />
            <Taller />
            <Trabajos />
            <Faq />
            <Mapa />
        </>
    )
}
export default PaginaInicial
