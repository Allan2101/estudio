import type { Details, Line } from "../state/booking";
import { fromIsoDate } from "./format";

const pad = (n: number) => String(n).padStart(2, "0");

const stamp = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

const escape = (s: string) => s.replace(/[\\;,]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");

export function buildIcs(opts: {
  code: string;
  details: Details;
  lines: Line[];
  duration: number;
  address: string;
  unitName: string;
  drink?: string;
}) {
  const { code, details, lines, duration, address, unitName, drink } = opts;
  const start = fromIsoDate(details.date);
  const [h, m] = details.time.split(":").map(Number);
  start.setHours(h, m, 0, 0);
  const end = new Date(start.getTime() + Math.max(duration, 30) * 60000);

  const description = [
    `Reserva ${code}`,
    ...lines.map((l) => `• ${l.title}`),
    drink ? `Boas-vindas: ${drink}` : "",
    "Chegue 10 minutos antes — o chá estará pronto.",
  ]
    .filter(Boolean)
    .join("\n");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Casa Aura//Reserva//PT-BR",
    "BEGIN:VEVENT",
    `UID:${code}@casa-aura`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${escape(`Casa Aura · ${unitName}`)}`,
    `LOCATION:${escape(`${address} · São Paulo`)}`,
    `DESCRIPTION:${escape(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `casa-aura-${code}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
