"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Clock3 } from "lucide-react";

interface MediaItem {
  url: string;
  alternativeText?: string | null;
}

export interface Actividad {
  id: number;
  titulo: string;
  fecha: string;
  hora: string;
  icono?: MediaItem | null;
}

interface ActividadesCarouselProps {
  actividades: Actividad[];
}

function formatFecha(fecha: string) {
  const [year, month, day] = fecha.split("-").map(Number);

  const date = new Date(Date.UTC(year, month - 1, day));

  return {
    dia: day,
    mes: date.toLocaleDateString("es-BO", {
      month: "long",
      timeZone: "UTC",
    }).toUpperCase(),
    semana: date.toLocaleDateString("es-BO", {
      weekday: "long",
      timeZone: "UTC",
    }).toUpperCase(),
  };
}

export default function ActividadesCarousel({
  actividades,
}: ActividadesCarouselProps) {

  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {

    const container = carouselRef.current;

    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      "[data-actividad-card]"
    );

    const distance = card
      ? card.getBoundingClientRect().width + 16
      : 250;

    container.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  if (!actividades.length) return null;

  return (
    <div className="relative">

      {/* Carrusel */}
      <div
        ref={carouselRef}
        className="
          flex gap-4
          overflow-x-auto
          scroll-smooth
          snap-x snap-mandatory
          pb-6
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >

        {actividades.map((act) => {

          const fecha = formatFecha(act.fecha);

          return (
            <article
              key={act.id}
              data-actividad-card
              className="
                snap-start
                shrink-0
                basis-[85%]
                sm:basis-[48%]
                md:basis-[31%]
                lg:basis-[calc((100%-4rem)/5)]
                bg-white
                border border-indigo-100
                rounded-2xl
                shadow-md
                hover:shadow-xl
                hover:-translate-y-1
                transition-all duration-300
                p-5
                flex flex-col
                items-center
                text-center
                min-h-[300px]
              "
            >

              {/* Icono */}
              <div className="w-20 h-20 rounded-full bg-indigo-50 flex items-center justify-center mb-4">

                {act.icono?.url ? (
                  <Image
                    src={act.icono.url}
                    alt={act.icono.alternativeText || act.titulo}
                    width={64}
                    height={64}
                    className="object-contain w-16 h-16"
                  />
                ) : (
                  <span className="text-4xl">🙏</span>
                )}

              </div>

              {/* Fecha */}
              <div className="bg-indigo-600 text-white rounded-xl px-5 py-3 mb-4">

                <p className="text-xs font-semibold">
                  {fecha.semana}
                </p>

                <p className="text-3xl font-bold leading-tight">
                  {fecha.dia}
                </p>

                <p className="text-xs font-semibold">
                  {fecha.mes}
                </p>

              </div>

              {/* Título */}
              <h3 className="font-bold text-slate-900 text-base mb-4 flex-1">
                {act.titulo}
              </h3>

              {/* Hora */}
              <div className="flex items-center gap-2 text-gray-600">

                <Clock3 size={18} className="text-indigo-600" />

                <span className="text-sm">
                  {act.hora}
                </span>

              </div>

            </article>
          );
        })}

      </div>

      {/* Flechas */}
      {actividades.length > 1 && (
        <div className="flex justify-center gap-4 mt-4">

          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Actividades anteriores"
            className="w-11 h-11 flex items-center justify-center rounded-full bg-white border border-indigo-200 text-indigo-600 shadow hover:bg-indigo-600 hover:text-white transition"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Actividades siguientes"
            className="w-11 h-11 flex items-center justify-center rounded-full bg-white border border-indigo-200 text-indigo-600 shadow hover:bg-indigo-600 hover:text-white transition"
          >
            <ChevronRight size={22} />
          </button>

        </div>
      )}

    </div>
  );
}