import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY no configurada");
}

// Exportamos la instancia (esto es un objeto, por eso no puede ir en un "use server")
export const resend = new Resend(process.env.RESEND_API_KEY);