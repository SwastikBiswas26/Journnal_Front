const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://journal-app-backend-rdjk.onrender.com/api";

export const signupUser = async (data) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const loginUser = async (data) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const getMe = async () => {
  const token = localStorage.getItem("token");
  if (!token) return { success: false, error: "No authentication token found" };

  try {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};
