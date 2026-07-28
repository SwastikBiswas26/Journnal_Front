const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://journal-app-backend-rdjk.onrender.com/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
};

export const fetchFeed = async (limit = 20, skip = 0) => {
  try {
    const res = await fetch(`${BASE_URL}/journals/feed?limit=${limit}&skip=${skip}`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const fetchMyJournals = async (isPublicFilter = null) => {
  try {
    let url = `${BASE_URL}/journals/my`;
    if (isPublicFilter !== null && isPublicFilter !== undefined) {
      url += `?is_public=${isPublicFilter}`;
    }
    const res = await fetch(url, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const createJournal = async (data) => {
  try {
    const res = await fetch(`${BASE_URL}/journals`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const updateJournalPrivacy = async (postId, isPublic) => {
  try {
    const res = await fetch(`${BASE_URL}/journals/${postId}/privacy`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify({ is_public: isPublic }),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const updateJournal = async (postId, data) => {
  try {
    const res = await fetch(`${BASE_URL}/journals/${postId}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const deleteJournal = async (postId) => {
  try {
    const res = await fetch(`${BASE_URL}/journals/${postId}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const toggleReaction = async (postId, type = "like") => {
  try {
    const res = await fetch(`${BASE_URL}/journals/${postId}/react`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ type }),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};

export const removeReaction = async (postId) => {
  try {
    const res = await fetch(`${BASE_URL}/journals/${postId}/react`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (error) {
    return { success: false, error: error.message || "Network error" };
  }
};
