import { DEFAULT_ERROR_MESSAGE, ERROR_MESSAGES } from "../constants/errors";

const API_URL = "http://localhost:4555";

// Fonctions fournies par AuthContext : ce fichier n'est pas un composant, il ne peut pas appeler useNavigate lui-même
let handlers = { onUnauthorized: null, onForbidden: null };

export function setApiHandlers(newHandlers) {
  handlers = newHandlers;
}

// On ajoute status, code et details à l'objet Error pour que les composants puissent les lire (error.status…)
function createApiError({ status, code, message, details = [] }) {
  const error = new Error(ERROR_MESSAGES[code] ?? message ?? DEFAULT_ERROR_MESSAGE);
  error.status = status;
  error.code = code;
  error.details = details;
  return error;
}
// Bearer : schéma d'authentification HTTP, le serveur lit le token dans ce header
export async function request(path, { method = "GET", body, token } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
  
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {// catch sans paramètre : l'erreur ne nous sert pas, fetch échoue ici uniquement si le serveur est injoignable
    throw createApiError({ status: 0, code: "SERVER_UNREACHABLE" });
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 401 && path !== "/login") handlers.onUnauthorized?.();
    if (res.status === 403 && data?.code === "ADMIN_REQUIRED") handlers.onForbidden?.();
    throw createApiError({
      status: res.status,
      code: data?.code,
      message: data?.message,
      details: data?.details,
    });
  }

  return data;
}
