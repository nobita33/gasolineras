import { NextRequest, NextResponse } from "next/server";
import { searchStations, SearchError } from "@/lib/search";
import { isValidSpanishPostalCode, sanitizePostalCode } from "@/lib/postalCode";
import { DEFAULT_FUEL, isValidFuelId } from "@/lib/fuelTypes";
import { ApiErrorResponse } from "@/lib/types";

export const runtime = "nodejs";

const ALLOWED_RADII = [1, 5, 10, 20];
const DEFAULT_RADIUS = 10;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const cpRaw = searchParams.get("cp");
  const latRaw = searchParams.get("lat");
  const lonRaw = searchParams.get("lon");
  const fuelRaw = searchParams.get("fuel") || DEFAULT_FUEL;
  const radiusRaw = searchParams.get("radio");

  const fuel = isValidFuelId(fuelRaw) ? fuelRaw : DEFAULT_FUEL;

  let radiusKm = DEFAULT_RADIUS;
  if (radiusRaw) {
    const parsed = parseInt(radiusRaw, 10);
    if (ALLOWED_RADII.includes(parsed)) {
      radiusKm = parsed;
    }
  }

  const hasCoords = latRaw !== null && lonRaw !== null;
  const lat = hasCoords ? parseFloat(latRaw as string) : null;
  const lon = hasCoords ? parseFloat(lonRaw as string) : null;

  if (hasCoords && (lat === null || lon === null || Number.isNaN(lat) || Number.isNaN(lon))) {
    return NextResponse.json<ApiErrorResponse>(
      { error: "Las coordenadas proporcionadas no son válidas.", code: "INVALID_POSTAL_CODE" },
      { status: 400 }
    );
  }

  let postalCode: string | null = null;
  if (!hasCoords) {
    if (!cpRaw) {
      return NextResponse.json<ApiErrorResponse>(
        {
          error: "Indica un código postal (parámetro 'cp') o unas coordenadas ('lat' y 'lon').",
          code: "MISSING_PARAMS",
        },
        { status: 400 }
      );
    }
    postalCode = sanitizePostalCode(cpRaw);
    if (!isValidSpanishPostalCode(postalCode)) {
      return NextResponse.json<ApiErrorResponse>(
        { error: "El código postal introducido no es válido.", code: "INVALID_POSTAL_CODE" },
        { status: 400 }
      );
    }
  }

  try {
    const result = await searchStations({
      postalCode,
      lat,
      lon,
      fuel,
      radiusKm,
    });

    return NextResponse.json(result, {
      headers: {
        // Caché corta en el edge/CDN; los datos ya vienen cacheados en
        // memoria del proceso durante 10 minutos (ver lib/ministerioClient.ts)
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
      },
    });
  } catch (err) {
    if (err instanceof SearchError) {
      const status = err.code === "UPSTREAM_UNAVAILABLE" ? 502 : 404;
      return NextResponse.json<ApiErrorResponse>(
        { error: err.message, code: err.code },
        { status }
      );
    }

    console.error("Error inesperado en /api/gasolineras", err);
    return NextResponse.json<ApiErrorResponse>(
      { error: "Ha ocurrido un error inesperado. Inténtalo de nuevo.", code: "UNKNOWN" },
      { status: 500 }
    );
  }
}
