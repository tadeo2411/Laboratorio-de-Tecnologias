export const TELEFONO = '+54 9 2664 34-4135'
export const WHATSAPP = '5492664344135'
export const MAIL = 'leoaromataris@gmail.com'
export const DIRECCION = 'Tobar García 1155, San Luis'
export const HORARIO = 'Lunes a viernes de 8:00 a 18:00'
export const GARANTIA = '2 meses'
export const MEDIOS_DE_PAGO = 'Efectivo o transferencia'
export const MENSAJE_CONSULTA = 'Hola, quisiera hacer una consulta'
export const URL_COMO_LLEGAR = 'https://www.google.com/maps/search/?api=1&query=303+mecánica+inyección+San+Luis'

export function urlWhatsApp(texto) {
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
}
