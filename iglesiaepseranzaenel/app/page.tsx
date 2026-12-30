import HeroSlider from "@/components/HeroSlider";
import HomeLiveSection from "@/components/HomeLiveSection";
import ActividadesSemana from "@/components/ActividadesSemana";

import { getData } from "@/lib/api";
import { getSlidesByPage } from "@/utils/slides";

export const dynamic = "force-dynamic";

export default async function Home() {

  const data = await getData(
    "inicios?populate[Imagenes][populate]=src"
  );

  const slides = getSlidesByPage(data, "Inicio");

  return (
    <main>

      {/* 1. Bienvenida */}
      <HeroSlider
        slides={slides ?? []}
        autoPlay
        interval={6000}
        fitMode="cover"
      />

      {/* 2. Transmisión */}
      <HomeLiveSection />

      {/* 3. Actividades */}
      <ActividadesSemana />

    </main>
  );
}