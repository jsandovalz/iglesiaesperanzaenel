import { CalendarDays, PlayCircle, Youtube } from "lucide-react";
import type { HomePredica } from "@/lib/api";

interface Props {
  predica: HomePredica | null;
}

function obtenerYoutubeId(valor?: string): string | null {
  if (!valor) return null;

  const input = valor.trim();

  // ID directo de YouTube
  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return input;
  }

  try {
    const url = new URL(input);

    const hostname = url.hostname.toLowerCase();

    if (
      hostname === "youtube.com" ||
      hostname === "www.youtube.com" ||
      hostname === "m.youtube.com"
    ) {
      const id =
        url.searchParams.get("v") ||
        url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1];

      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (hostname === "youtu.be" || hostname === "www.youtu.be") {
      const id = url.pathname.split("/")[1];

      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
  } catch {
    return null;
  }

  return null;
}

function obtenerDescripcion(value: unknown): string {
  if (typeof value === "string") return value;

  if (!Array.isArray(value)) return "";

  return value
    .flatMap((block: any) =>
      Array.isArray(block.children)
        ? block.children.map((child: any) => child.text || "")
        : []
    )
    .join(" ");
}

export default function HomeSermonSection({ predica }: Props) {
  if (!predica) return null;

  const youtubeId = obtenerYoutubeId(predica.Url);

  const youtubeUrl = youtubeId
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : null;

  const descripcion = obtenerDescripcion(predica.Descripcion);

  const fecha = predica.Fecha
    ? new Date(`${predica.Fecha}T12:00:00`).toLocaleDateString("es-BO", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <section className="bg-gradient-to-br from-white via-indigo-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Columna izquierda */}
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
              <PlayCircle size={18} />
              Prédica destacada
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              {predica.Titulo}
            </h2>

            {descripcion && (
              <p className="text-lg text-gray-600 leading-relaxed">
                {descripcion}
              </p>
            )}

            {fecha && (
              <div className="flex items-center gap-2 text-slate-700">
                <CalendarDays size={22} className="text-indigo-600" />
                <span>{fecha}</span>
              </div>
            )}

            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-xl font-semibold shadow-lg transition"
              >
                <Youtube size={23} />
                Ver en YouTube
              </a>
            )}
          </div>

          {/* Columna derecha */}
          <div className="relative">
            <div className="absolute -inset-4 bg-indigo-200/40 rounded-3xl blur-2xl" />

            <div className="relative bg-white p-3 rounded-3xl shadow-2xl border border-indigo-100">
              <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
                {youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
                    title={predica.Titulo}
                    className="w-full h-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white px-6 text-center">
                    Video no disponible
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