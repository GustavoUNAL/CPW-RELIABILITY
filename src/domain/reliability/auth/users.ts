export type UserRole = "admin" | "innovacion" | "gerencia" | "operacion" | "generacion";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  /** Cargo o función (solo UI / directorio). */
  title?: string;
  /** SHA-256 hex of `cpw-rel:${email}:${password}` — never store plaintext. */
  passwordHash: string;
};

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

/**
 * Interruptor de acceso.
 * false = entra directo, sin pantalla de login (pruebas locales).
 * true  = pide usuario y contraseña (activar al desplegar).
 */
export const AUTH_ENABLED = true;

/** Sesión usada mientras AUTH_ENABLED es false. */
export const LOCAL_PREVIEW_USER: SessionUser = {
  id: "usr-gustavo",
  name: "Gustavo Arteaga",
  email: "innovacion.confiabilidad@copower.com.co",
  role: "admin",
};

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Administrador",
  innovacion: "Innovación",
  gerencia: "Gerencia",
  operacion: "Operación",
  generacion: "Generación",
};

/**
 * Usuarios semilla de la plataforma.
 * Contraseñas solo como hash; verificación en cliente (SPA offline).
 *
 * Credenciales (entregar por canal seguro; no versionar en claro fuera de ops):
 * - Gustavo Arteaga · admin · innovacion.confiabilidad@copower.com.co
 * - William Triana · ingeniero de confiabilidad · ingeniero.confiabilidad@copower.com.co
 * - Hector Amaya · líder de operación · lideroperaciones@copower.com.co
 */
export const APP_USERS: readonly AppUser[] = [
  {
    id: "usr-gustavo",
    name: "Gustavo Arteaga",
    email: "innovacion.confiabilidad@copower.com.co",
    role: "admin",
    title: "Administrador · Innovación",
    passwordHash: "8fff6891f7c55a0c328952e2aad747b8894b9ee45b18c284e73f6abd7878eb1f",
  },
  {
    id: "usr-william",
    name: "William Triana",
    email: "ingeniero.confiabilidad@copower.com.co",
    role: "operacion",
    title: "Ingeniero de confiabilidad",
    passwordHash: "1ccf78b181d2a5c00b4d76d74e1251a1b4842516e7d0e97bf4b54b1067fe5223",
  },
  {
    id: "usr-hector",
    name: "Hector Amaya",
    email: "lideroperaciones@copower.com.co",
    role: "operacion",
    title: "Líder de operación",
    passwordHash: "b64c1d4d73ec98a61bd75a957902af0146c83f06f4dfebb11ef3b8e37d6e7c58",
  },
];

export function findUserByEmail(email: string): AppUser | undefined {
  const key = email.trim().toLowerCase();
  return APP_USERS.find((u) => u.email.toLowerCase() === key);
}

export async function hashPassword(email: string, password: string): Promise<string> {
  const payload = `cpw-rel:${email.trim().toLowerCase()}:${password}`;
  const data = new TextEncoder().encode(payload);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function authenticate(
  email: string,
  password: string,
): Promise<{ ok: true; user: SessionUser } | { ok: false; error: string }> {
  const user = findUserByEmail(email);
  if (!user) {
    return { ok: false, error: "Correo o contraseña incorrectos." };
  }
  const hash = await hashPassword(user.email, password);
  if (hash !== user.passwordHash) {
    return { ok: false, error: "Correo o contraseña incorrectos." };
  }
  return {
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
