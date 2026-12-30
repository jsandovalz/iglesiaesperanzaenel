import { getActividades, getURL } from "@/lib/api";

import ActividadesCarousel, { Actividad } from "@/components/ActividadesCarousel";

interface StrapiMedia {
  url: string;
  alternativeText?: string | null;
}
interface StrapiActividad {
  id: number;
  titulo: string;
  fecha: string;
  hora: string;
  icono?: StrapiMedia | null;
}
function getMediaUrl(url?: string | null) {
  if (!url) return "";

  if (url.startsWith("http")) {
    return url;
  }

  return `${getURL()}${url}`;
}

export default async function ActividadesSemana() {
  const data = await getActividades();

  const actividades: Actividad[] = (
    (data?.actividades ?? []) as StrapiActividad[]
  )
    .map((act) => ({
      id: act.id,
      titulo: act.titulo,
      fecha: act.fecha,
      hora: act.hora,
      icono: act.icono?.url
        ? {
            url: getMediaUrl(act.icono.url),
            alternativeText: act.icono.alternativeText,
          }
        : null,
    }))
    .sort((a, b) => {

      const fechaA = `${a.fecha}T${a.hora || "00:00"}`;
      const fechaB = `${b.fecha}T${b.hora || "00:00"}`;

      return fechaA.localeCompare(fechaB);

    });

  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Encabezado */}
        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900">
            {data?.titulo || "Actividades de la Semana"}
          </h2>

          <div className="w-20 h-1 bg-indigo-600 rounded-full mx-auto mt-5" />

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Conoce nuestras actividades y acompáñanos
            durante la semana.
          </p>

        </div>

        {/* Carrusel */}
        {actividades.length > 0 ? (
          <ActividadesCarousel actividades={actividades} />
        ) : (
          <p className="text-center text-gray-500">
            No hay actividades programadas.
          </p>
        )}

      </div>

    </section>
  );
}