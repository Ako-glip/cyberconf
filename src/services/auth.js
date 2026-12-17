import { request } from "./api";

export function login(id, password) {
  return request("/login", { method: "POST", body: { id, password } });
}

export function signup(id, password) {
  return request("/signup", { method: "POST", body: { id, password } });
}

export function getIsAdmin(token) {
  return request("/isadmin", { token });
}
