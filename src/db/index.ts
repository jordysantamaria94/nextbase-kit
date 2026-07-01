import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL no está definida en las variables de entorno");
}

// CONFIGURACIÓN SENIOR PARA NEXT.JS + SUPABASE:
// 1. max: 10 -> Evita que una sola instancia de Next.js acapare demasiadas conexiones.
// 2. prepare: false -> OBLIGATORIO si usas el Pooler de Supabase (Supavisor / PgBouncer),
//    ya que los poolers no soportan prepared statements entre distintas sesiones.
const client = postgres(connectionString, {
    prepare: false,
    max: 10
});

// Declaramos la variable en el scope global de Node.js para que sobreviva al Hot Reload
declare global {
    // eslint-disable-next-line no-var
    var globalDb: ReturnType<typeof drizzle<typeof schema>> | undefined;
}

// Si ya existe una conexión global la reutilizamos, si no, creamos una nueva
export const db = global.globalDb //|| drizzle(client, { schema });

if (process.env.NODE_ENV !== "production") {
    global.globalDb = db;
}