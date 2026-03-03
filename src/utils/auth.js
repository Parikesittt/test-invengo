export const isAuthenticated = () => {
    const token = localStorage.getItem("token");

    if (!token || token === "undefined") {
        return false;
    }

    return true;
};

export const getToken = () => {
    return localStorage.getItem("token");
};

export const logout = () => {
    localStorage.removeItem("token");
};