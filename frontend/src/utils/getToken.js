const getToken = () => {
  try {
    const token = localStorage.getItem("token");
    return token || null;
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
};

export default getToken;