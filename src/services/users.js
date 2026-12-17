import { request } from "./api";

export function getUsers(token) {
  return request("/users", { token });
}

export function changeUserType(token, id, newType) {
  return request(`/usertype/${id}`, { method: "PATCH", body: { newType }, token });
}
