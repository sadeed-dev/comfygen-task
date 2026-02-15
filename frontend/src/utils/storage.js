export const getToken = () => localStorage.getItem("token");
export const setToken = (t) => localStorage.setItem("token", t);
export const clearToken = () => localStorage.removeItem("token");

export const getUser = () => {
  const v = localStorage.getItem("user");
  return v ? JSON.parse(v) : null;
};
export const setUser = (u) => localStorage.setItem("user", JSON.stringify(u));
export const clearUser = () => localStorage.removeItem("user");
