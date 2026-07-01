import { formatLongDate } from "@/lib/dates";
import { clsx, type ClassValue } from "clsx";
//import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

interface SendTriageWhatsAppProps {
  phone: string;
  patientName: string;
  appointmentDate: string;
  triageUrl: string;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    //toast.success("Copiado en el portapapeles");
    return true;
  } catch (err) {
    console.error("Error al copiar:", err);
    return false;
  }
}

export function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export function handleSendTriageWhatsApp({
  phone,
  patientName,
  appointmentDate,
  triageUrl,
}: SendTriageWhatsAppProps) {
  const cleanPhone = phone.replace(/\D/g, "");
  const message = `Hola *${patientName}*, confirmamos tu cita para el *${formatLongDate(appointmentDate)}*.\n\nPor favor, apóyanos respondiendo este breve cuestionario de triage médico antes de tu llegada:\n ${triageUrl}`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}