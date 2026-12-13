export function Marca() {
  return (
    <section className="bg-marino py-16 text-white md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-white/60">La marca</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight md:text-4xl">Hecho en Taiwán por POSSMEI</h2>
          <p className="mt-4 text-white/80">
            POSSMEI nació en 2009 en Nueva Taipéi, fundada por Jacky Wang, y lleva más de 17 años creando bebidas con perlas.
            Hoy está en Europa y Estados Unidos, y POPPING JACKY ya se vende en Lima y sigue llegando a más ciudades del Perú.
          </p>
          <p className="mt-4 text-sm text-white/60">
            En Lima, el representante oficial de POSSMEI es Boba Market+. FYP STORE distribuye POPPING JACKY en Junín y provincias.
          </p>
        </div>
        <div className="flex items-center justify-center gap-8">
          <img src="/media/img/logo-possmei.png" alt="POSSMEI" className="h-20 w-auto rounded-xl bg-white p-3" />
          <img src="/media/img/logo-popping-jacky.png" alt="POPPING JACKY" className="h-24 w-auto" />
        </div>
      </div>
    </section>
  );
}
