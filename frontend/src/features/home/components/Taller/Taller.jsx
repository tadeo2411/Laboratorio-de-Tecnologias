function Taller() {
    return (
        <section className="seccion seccion--oscura" id="taller" aria-labelledby="taller-titulo">
            <div className="container">
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="col-lg-5">
                        <h2 id="taller-titulo" className="seccion__titulo">El taller</h2>
                        <p className="seccion__bajada">
                            Tenemos escáner para el diagnóstico, herramientas para desarmar motores
                            y lugar para trabajar con autos, camionetas y camiones.
                        </p>
                        <p className="seccion__bajada">
                            Trabajamos sobre vehículos de uso diario, de trabajo y de competición.
                        </p>
                    </div>
                    <div className="col-lg-7">
                        <img
                            className="taller__foto"
                            src="/images/landing/equipo.webp"
                            alt="Mecánico con la remera del taller trabajando en un auto de competición"
                            loading="lazy"
                            width="1200"
                            height="900"
                        />
                    </div>
                </div>
                <img
                    className="taller__foto taller__foto--ancha"
                    src="/images/landing/taller.webp"
                    alt="Interior del taller con varios vehículos en reparación"
                    loading="lazy"
                    width="1600"
                    height="900"
                />
            </div>
        </section>
    )
}
export default Taller
