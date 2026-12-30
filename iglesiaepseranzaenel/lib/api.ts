import axios from "axios";
import { toRichText } from './utils';

console.log("ENV API_URL=",process.env.API_URL);
const API_URL = process.env.API_URL || "https://iee-production.up.railway.app";

export const fetchData = async (endpoint: string) => {
  const res = await axios.get(`${API_URL}/api/${endpoint}`);
  return res.data.data;
};

export function getURL() {
  return process.env.API_URL || "https://iee-production.up.railway.app";
}
export async function getData(endpoint: string) {
  console.log("API_URL=",API_URL);
  //?populate=*
  try {
    console.log("Fetch=",`${API_URL}/api/${endpoint}`);
    const response = await fetch(`${API_URL}/api/${endpoint}`,{next: { revalidate: 86400 }})
    console.log("Response=",response);
    if(!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    // console.log("DATA=",data);
    return data.data;
  } catch(error) {
    console.error('Error getting data:',error)
    return null
  }
}
export async function getDataWithPagination(endpoint: string) {
  //?populate=*
  try {
    const response = await fetch(`${API_URL}/api/${endpoint}`,{next: { revalidate: 600 }})
    if(!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    // console.log("DATA=",data);
    return data;
  } catch(error) {
    console.error('Error getting data:',error)
    return null
  }
}

export async function createInteraction(Tipo: "Peticion" | "Testimonio", Nombre: string, descripcion: string) {
  const res = await fetch(`${API_URL}/api/interaccions`, {
    next: { revalidate: 300 },
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${token}`, // si usas autenticación
    },
    body: JSON.stringify({
      data: {
        Tipo,
        Nombre,
        Descripcion: toRichText(descripcion),
      },
    }),
  });

  return res.json();
}

export async function getActividades() {
  try {
    const res = await fetch(
      `${API_URL}/api/actividadsemana?populate[actividades][populate]=icono`,
      { cache: "no-store",
        next: { revalidate: 600 } // 10 minutos
       }
    );

    if (!res.ok) return null;

    const json = await res.json();
  
    // ESTA ES LA PARTE CORRECTA
    return json?.data || null;

  } catch (error) {
    console.error("Error cargando actividades:", error);
    return null;
  }
}

export interface HomePredica {
  documentId: string;
  Titulo: string;
  Descripcion?: unknown;
  Tipo?: string;
  Url?: string;
  Fecha?: string;
  destacadoHome?: boolean;
}

export async function getHomePredica(): Promise<HomePredica | null> {
  const baseUrl = getURL();

  if (!baseUrl) {
    console.error("STRAPI_URL no está configurada");
    return null;
  }

  const endpoint = `${baseUrl.replace(/\/$/, "")}/api/multimedias`;

  async function consultar(destacado: boolean) {
    const params = new URLSearchParams();

    if (destacado) {
      params.set("filters[destacadoHome][$eq]", "true");
    }

    params.set("sort[0]", "Fecha:desc");
    params.set("pagination[pageSize]", "1");
    params.set("status", "published");

    const response = await fetch(`${endpoint}?${params}`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Strapi respondió ${response.status}`);
    }

    const json = await response.json();

    return (json.data?.[0] ?? null) as HomePredica | null;
  }

  try {
    return (await consultar(true)) ?? (await consultar(false));
  } catch (error) {
    console.error("Error obteniendo prédica del Home:", error);
    return null;
  }
}
