// -----------------------------------------------------------------------------
// Parser "best effort" del campo Horario que devuelve el Ministerio.
// Formatos típicos observados en la fuente oficial:
//   "L-D: 24H"
//   "L-D: 07:00-22:00"
//   "L-V: 06:00-22:00; S: 07:30-15:30; D: 09:00-15:00"
//   "L-S: 08:00-22:00; D: 09:00-21:00"
// Si el formato no se reconoce, devolvemos null (desconocido) en lugar de
// arriesgarnos a mostrar información incorrecta.
// -----------------------------------------------------------------------------

const DAY_CODES: Record<string, number> = {
  L: 1,
  M: 2,
  X: 3,
  J: 4,
  V: 5,
  S: 6,
  D: 0,
};

interface DayRange {
  days: number[]; // 0 (domingo) - 6 (sábado)
  startMinutes: number;
  endMinutes: number;
  is24h: boolean;
}

function expandDayRange(token: string): number[] {
  // token tipo "L-V", "S", "D"
  const parts = token.split("-").map((p) => p.trim().toUpperCase());
  if (parts.length === 1) {
    const day = DAY_CODES[parts[0]];
    return day !== undefined ? [day] : [];
  }
  const [startCode, endCode] = parts;
  const start = DAY_CODES[startCode];
  const end = DAY_CODES[endCode];
  if (start === undefined || end === undefined) return [];

  // Recorremos en orden L,M,X,J,V,S,D (1,2,3,4,5,6,0)
  const order = [1, 2, 3, 4, 5, 6, 0];
  const startIdx = order.indexOf(start);
  const endIdx = order.indexOf(end);
  if (startIdx === -1 || endIdx === -1) return [];

  const days: number[] = [];
  let i = startIdx;
  while (true) {
    days.push(order[i]);
    if (i === endIdx) break;
    i = (i + 1) % 7;
    if (days.length > 7) break; // salvaguarda
  }
  return days;
}

function parseTimeToMinutes(time: string): number | null {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  if (h > 24 || m > 59) return null;
  return h * 60 + m;
}

export function parseSchedule(raw: string | undefined | null): DayRange[] | null {
  if (!raw || raw.trim() === "") return null;

  const segments = raw.split(";").map((s) => s.trim()).filter(Boolean);
  if (segments.length === 0) return null;

  const ranges: DayRange[] = [];

  for (const segment of segments) {
    const [dayPart, timePart] = segment.split(":").length >= 2
      ? [segment.split(":")[0], segment.split(":").slice(1).join(":").trim()]
      : [null, null];

    if (!dayPart || !timePart) return null;

    const days = expandDayRange(dayPart);
    if (days.length === 0) return null;

    if (/^24H$/i.test(timePart.trim())) {
      ranges.push({ days, startMinutes: 0, endMinutes: 24 * 60, is24h: true });
      continue;
    }

    const timeMatch = timePart.match(/^(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/);
    if (!timeMatch) return null;

    const start = parseTimeToMinutes(timeMatch[1]);
    const end = parseTimeToMinutes(timeMatch[2]);
    if (start === null || end === null) return null;

    ranges.push({ days, startMinutes: start, endMinutes: end, is24h: false });
  }

  return ranges;
}

/**
 * Devuelve true/false si se puede determinar con el horario dado, o null
 * si el formato no se pudo interpretar de forma fiable.
 */
export function isOpenAt(raw: string | undefined | null, date: Date): boolean | null {
  const ranges = parseSchedule(raw);
  if (!ranges) return null;

  const day = date.getDay(); // 0-6, domingo = 0
  const minutes = date.getHours() * 60 + date.getMinutes();

  for (const range of ranges) {
    if (!range.days.includes(day)) continue;
    if (range.is24h) return true;

    if (range.endMinutes >= range.startMinutes) {
      // Rango normal dentro del mismo día
      if (minutes >= range.startMinutes && minutes <= range.endMinutes) return true;
    } else {
      // Rango que cruza medianoche (p.ej. 22:00-02:00)
      if (minutes >= range.startMinutes || minutes <= range.endMinutes) return true;
    }
  }

  return false;
}
