const BASE_URL = "/api/courses";

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const api = {
  list: (status) => {
    const query = status && status !== "all" ? `?status=${status}` : "";
    return fetch(`${BASE_URL}${query}`).then(handleResponse);
  },

  create: (payload) =>
    fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).then(handleResponse),

  updateProgress: (id, delta) =>
    fetch(`${BASE_URL}/${id}/progress`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ delta }),
    }).then(handleResponse),

  remove: (id) =>
    fetch(`${BASE_URL}/${id}`, { method: "DELETE" }).then(handleResponse),
};
