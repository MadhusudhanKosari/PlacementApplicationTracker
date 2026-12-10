
const API_URL = import.meta.env.VITE_API_URL;

const request = async (url, options = {}) => {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const result = await response.json();

    if (!response.ok) {
        const errorMessage = result.errors
            ? result.errors.join(", ")
            : result.message || "Something went wrong";

        throw new Error(errorMessage);
    }

    return result;
};

// Fetch all applications
export const getApplications = async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.search) {
        params.append("search", filters.search);
    }

    if (filters.status) {
        params.append("status", filters.status);
    }

    const query = params.toString();
    const url = query ? `${API_URL}?${query}` : API_URL;

    return request(url);
};

// Fetch dashboard statistics
export const getDashboardStats = async () => {
    return request(`${API_URL}/stats`);
};

// Add a new application
export const createApplication = async (applicationData) => {
    return request(API_URL, {
        method: "POST",
        body: JSON.stringify(applicationData)
    });
};

// Update an application
export const updateApplication = async (id, applicationData) => {
    return request(`${API_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(applicationData)
    });
};

// Delete an application
export const deleteApplication = async (id) => {
    return request(`${API_URL}/${id}`, {
        method: "DELETE"
    });
};
