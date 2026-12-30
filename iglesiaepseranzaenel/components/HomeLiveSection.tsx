import { CalendarDays, Clock3, Youtube } from "lucide-react";

interface HomeLiveSectionProps {
  youtubeId?: string;
  youtubeUrl?: string;
  isLive?: boolean;
}

export default function HomeLiveSection({
  youtubeId,
  youtubeUrl,
  isLive = false,
}: HomeLiveSectionProps) {

  return (
    <section className="bg-gradient-to-br from-white via-indigo-50 to-white py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Información */}
          <div className="space-y-6">

            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
                isLive
                  ? "bg-red-600 text-white"
                  : "bg-indigo-100 text-indigo-700"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isLive ? "bg-white animate-pulse" : "bg-indigo-500"
                }`}
              />

              {isLive ? "EN VIVO" : "Nuestros cultos"}
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Transmisión
              <span className="block text-indigo-600">
                del Culto
              </span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Acompáñanos cada domingo en nuestro culto general.

              Comparte con nosotros un tiempo de adoración,
              enseñanza de la Palabra de Dios y comunión.
            </p>

            {/* Horario */}
            <div className="flex flex-wrap gap-5 text-slate-700">

              <div className="flex items-center gap-2">
                <CalendarDays className="text-indigo-600" size={22} />
                <span className="font-semibold">
                  Domingo
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Clock3 className="text-indigo-600" size={22} />
                <span className="font-semibold">
                  11:00 a 12:30
                </span>
              </div>

            </div>

            {/* YouTube */}
            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-xl font-semibold shadow-lg transition"
              >
                <Youtube size={24} />
                Ver en YouTube
              </a>
            )}

          </div>

          {/* Reproductor */}
          <div className="relative">

            <div className="absolute -inset-4 bg-indigo-200/40 rounded-3xl blur-2xl" />

            <div className="relative bg-white p-3 rounded-3xl shadow-2xl border border-indigo-100">

              <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">

                {youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title="Transmisión Iglesia Esperanza en Él"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white gap-4">
                    <Youtube size={60} className="text-red-500" />

                    <p className="text-center px-4">
                      Visita nuestro canal para ver los cultos.
                    </p>
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}