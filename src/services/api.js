const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "ارتباط با سرور برقرار نشد.");
  return data;
}

export const api = {
  health: () => request("/health"),
  products: (params = "") => request(`/products${params}`),
  product: (id) => request(`/products/${id}`),
  categories: () => request("/categories"),
  login: (phone, password) => request("/auth/login", { method: "POST", body: JSON.stringify({ phone, password }) }),
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  sendContact: (payload) => request("/contact", { method: "POST", body: JSON.stringify(payload) }),
  createOrder: (payload, token) => request("/orders", {
    method: "POST", body: JSON.stringify(payload),
    headers: { Authorization: `Bearer ${token}` }
  })
};
