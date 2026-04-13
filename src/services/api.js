const BASE_URL = "http://127.0.0.1:8000";

// LOGIN ONLY
export const loginUser = async (userData) => {
  try {
    const response = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    // ✅ handle invalid responses
    if (!response.ok) {
      const errorData = await response.json();
      console.error("LOGIN FAILED:", errorData);
      return errorData;
    }

    const data = await response.json();
    console.log("LOGIN RESPONSE:", data);

    return data;

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return { error: "Something went wrong" };
  }
};
export const getRecommendations = async (token) => {
  try {
    const response = await fetch(`${BASE_URL}/recommend-workouts`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("AI ERROR:", error);
    return {};
  }
};