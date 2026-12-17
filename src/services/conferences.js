import { request } from "./api";

export function getConferences() {
  return request("/conferences");
}

export function getConference(id) {
  return request(`/conference/${id}`);
}

export function createConference(token, conference) {
  return request("/conference", { method: "POST", body: conference, token });
}

export function updateConference(token, id, conference) {
  return request(`/conference/${id}`, { method: "PATCH", body: conference, token });
}

export function deleteConference(token, id) {
  return request(`/conference/${id}`, { method: "DELETE", token });
}
