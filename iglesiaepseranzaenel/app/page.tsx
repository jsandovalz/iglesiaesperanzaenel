import HeroSlider from "@/components/HeroSlider";
import ActividadesSemana from "@/components/ActividadesSemana";

import { getData } from "@/lib/api";
import { getSlidesByPage } from "@/utils/slides";
import HomeSermonSection from "@/components/HomeSermonSection";
import { getHomePredica } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {

  const predica = await getHomePredica();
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
      <HomeSermonSection predica={predica} />

      {/* 3. Actividades */}
      <ActividadesSemana />

    </main>
  );
}