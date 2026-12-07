# Mejoras y descartes: cambios del 17/11

Revisados los commits `72bc4ac` (schema, seed y README), `dbc4a78` (avisos de service) y `2c55fac` (tablero por rol).

Probado en PostgreSQL 18: `schema.sql` y `seed.sql` corren completos con `ON_ERROR_STOP=1`, y `admin` / `Admin303!` sigue funcionando.

## Urgente

1. **El seed publica datos personales reales.** `seed.sql` tiene DNI, teléfono y nombre completo de personas reales (nosotros y familiares), y el repositorio es público.
   - Propuesta: reemplazarlos por datos inventados, por ejemplo DNI `30000001` y teléfono `2664000001`.
   - Ojo: aunque se cambie, queda en el historial de git. Sacarlo de ahí implica reescribir el historial (force-push), y eso lo decidimos entre todos.
2. **El seed trae los hashes de las cuentas del servidor.** El comentario dice que se armó con los datos que quedaron en el servidor privado.
   - Si alguna de esas contraseñas se usa en el VPS o en otro lado, hay que cambiarla.
   - Propuesta: dejar solo cuentas de prueba (`admin`, un mecánico y uno inactivo) con su contraseña en el README.

## Mejoras

3. **Ruta del README.** `psql ... -f seed.sql` falla si se corre desde la raíz; tiene que ser `-f database/seed.sql`.
4. **Falta un mecánico de prueba en el README.** Sin él no se puede mostrar la vista del mecánico en el tablero, que es justamente lo nuevo de `2c55fac`.
5. **Los datos de la demo ya vencieron.**
   - Los 3 turnos son de noviembre, así que "Próximos turnos" sale vacío.
   - Los avisos son de mayo de 2027 y, desde `dbc4a78`, solo se muestran los vencidos. Por eso ningún aviso aparece en Vehículos y no se puede mostrar "Gestionar aviso".
   - Propuesta: usar fechas relativas en el seed, por ejemplo `CURRENT_DATE + 2` para turnos y `CURRENT_DATE - 10` para un aviso vencido.
6. **El nombre `proximoService` ya no coincide con lo que trae.** Ahora solo devuelve avisos vencidos.
   - Opción A: renombrarlo a `avisoVencido`.
   - Opción B: mostrarlo con anticipación (`fecha_prevista <= CURRENT_DATE + 15`) para que el taller llame antes de que venza.
7. **`ezequielvital` (id 4) no tiene rol.** El login hace `JOIN` con `empleados_roles`, así que esa cuenta no puede entrar. Hay que asignarle un rol o sacarla.
8. **Limpieza del seed.** Corregir el usuario `purebademo2` (error de tipeo) y el motivo de turno `qawsda`.
9. **Accesibilidad del tablero.** Agregar `aria-pressed` a los botones "Todo el taller" / "Mis trabajos" para que el lector de pantalla diga cuál está activo.
10. **`validarMeses` (de antes, no de estos commits).** `?meses=abc` da `NaN` y pasa las dos validaciones. Sumar `Number.isNaN(meses)` para responder 400 en lugar de dejar que falle en SQL. Falta probarlo.

## Descartes

- **Sacar del README los usuarios de prueba (`mecanico`, `ex.mecanico`).** Propongo volver atrás ese cambio y que el seed los cree de nuevo (ver puntos 2 y 4).
- **Armar el seed con un volcado del servidor.** Propongo volver a un seed escrito a mano con datos inventados (ver punto 1).
- **Mezclar formato con cambios funcionales.** En `2c55fac` hay mucho cambio de espacios y llaves junto con la lógica nueva, y eso hace difícil revisar el diff. Para la próxima, conviene hacer el formateo en un commit aparte.

## Bien resuelto (no tocar)

- El filtro por rol del tablero se hace en el service del back, no solo ocultando cosas en el front.
- `EXISTS` evita contar dos veces una orden cuando el mismo mecánico tiene varios trabajos en ella.
- `programarAviso` con `make_interval` y 6 meses por defecto.
- `modificar` de vehículos devuelve `buscar(id)`, así la respuesta trae el aviso igual que el listado.
