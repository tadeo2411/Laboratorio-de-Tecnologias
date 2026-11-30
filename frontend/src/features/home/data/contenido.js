import { DIRECCION, HORARIO, GARANTIA, MEDIOS_DE_PAGO } from '../../../shared/constantes/contacto'

const CARPETA = '/images/landing'

export const familias = [
    {
        titulo: 'Diagnóstico, inyección y electricidad',
        texto: 'Antes de cambiar piezas, buscamos la falla con el escáner.',
        foto: `${CARPETA}/diagnostico.webp`,
        alt: 'Carro de trabajo con escáner automotor y computadora portátil',
        items: [
            'Diagnóstico computarizado y códigos de falla',
            'Inyección en motores nafteros y diésel',
            'Batería, alternador, arranque y cableado',
            'Diagnóstico y reparación de sistemas DPF/EGR'
        ]
    },
    {
        titulo: 'Mecánica y mantenimiento',
        texto: 'Desde el cambio de aceite hasta el desarme completo del motor.',
        foto: `${CARPETA}/mecanica.webp`,
        alt: 'Block de motor desarmado con sus cuatro cilindros a la vista',
        items: [
            'Aceite, filtros y control de niveles',
            'Frenos, dirección y suspensión',
            'Aire acondicionado',
            'Embrague, caja manual y automática',
            'Reparación de motor'
        ]
    },
    {
        titulo: 'Potenciación',
        texto: 'Para sacarle al motor más respuesta de la que trae de fábrica.',
        foto: `${CARPETA}/potenciacion.webp`,
        alt: 'Motor preparado con filtro de aire deportivo en un auto celeste',
        items: [
            'Chip tuning: reprogramación de la computadora del motor',
            'Instalación de inyecciones programables'
        ]
    }
]

export const sintomas = [
    { sintoma: 'Se encendió una luz en el tablero', revision: 'Leemos los códigos de falla para saber qué sistema está avisando.' },
    { sintoma: 'No arranca o le cuesta arrancar', revision: 'Revisamos batería, motor de arranque, sistema de carga y llegada de combustible.' },
    { sintoma: 'Perdió fuerza o larga humo', revision: 'Controlamos inyección y filtros y, en los diésel, el sistema DPF/EGR.' },
    { sintoma: 'Hace ruido o vibra al frenar', revision: 'Revisamos pastillas, discos, tambores y el circuito hidráulico.' },
    { sintoma: 'Golpea en los pozos o se va para un lado', revision: 'Revisamos amortiguadores, rótulas, bujes y dirección.' },
    { sintoma: 'El aire acondicionado no enfría', revision: 'Medimos presiones y revisamos el gas, el compresor y el circuito.' },
    { sintoma: 'Los cambios entran mal', revision: 'Revisamos embrague, caja y transmisión automática.' },
    { sintoma: 'Notás otra cosa', revision: 'Contanos qué escuchás o sentís y arrancamos por el diagnóstico.' }
]

export const pasos = [
    { titulo: 'Nos escribís o venís', texto: 'Podés coordinar un turno por WhatsApp. Si es una urgencia, traé el vehículo directo al taller.' },
    { titulo: 'Diagnosticamos', texto: 'Revisamos el vehículo y buscamos el origen de la falla. El diagnóstico se cobra.' },
    { titulo: 'Te pasamos el presupuesto', texto: 'Sabés qué hay que hacer y cuánto sale antes de decidir.' },
    { titulo: 'Reparamos y entregamos', texto: `El trabajo tiene ${GARANTIA} de garantía.` }
]

export const trabajos = [
    { foto: `${CARPETA}/trabajo-escaneo.webp`, ancho: 675, alto: 900, pie: 'Escaneo conectado debajo del tablero' },
    { foto: `${CARPETA}/trabajo-motor.webp`, ancho: 900, alto: 675, pie: 'Motor desarmado en el banco' },
    { foto: `${CARPETA}/trabajo-camion.webp`, ancho: 900, alto: 675, pie: 'Camión con la cabina volcada' },
    { foto: `${CARPETA}/trabajo-aire.webp`, ancho: 675, alto: 900, pie: 'Control del aire acondicionado' },
    { foto: `${CARPETA}/trabajo-frente.webp`, ancho: 675, alto: 900, pie: 'Frente desarmado para llegar al motor' },
    { foto: `${CARPETA}/trabajo-tablero.webp`, ancho: 900, alto: 506, pie: 'Tablero con instrumental adicional' }
]

export const preguntas = [
    { pregunta: '¿Necesito sacar turno?', respuesta: `No es obligatorio. Podés coordinar uno por WhatsApp o venir directo, sobre todo si es una urgencia. Atendemos ${HORARIO.toLowerCase()}.` },
    { pregunta: '¿El diagnóstico se cobra?', respuesta: 'Sí. Es parte del trabajo. Preguntanos el valor por WhatsApp o en el taller.' },
    { pregunta: '¿Qué vehículos atienden?', respuesta: 'Autos de todo tipo, camionetas y también camiones.' },
    { pregunta: '¿El trabajo tiene garantía?', respuesta: `Sí, ${GARANTIA}.` },
    { pregunta: '¿Cómo puedo pagar?', respuesta: `${MEDIOS_DE_PAGO}.` },
    { pregunta: '¿Qué pasa si no sé qué falla tiene?', respuesta: 'No hace falta que lo sepas. Contanos qué notás y lo averiguamos con el diagnóstico.' },
    { pregunta: '¿Dónde están y en qué horario?', respuesta: `En ${DIRECCION}. ${HORARIO}.` }
]
