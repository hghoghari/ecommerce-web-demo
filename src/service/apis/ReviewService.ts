import apiClientRawData from "./AxiosInstance/axiosInstanceRawData";

const handleRequest = async <T>(request: Promise<any>): Promise<T> => {
    try {
        const response = await request;
        return response.data;
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error("API Error:", error.message);
        }
        throw error;
    }
};

export const getReviews = async (params?: { productId?: string; userId?: string }) =>
    handleRequest(apiClientRawData.get("reviews", { params }));

export const getReviewById = async (id: string) =>
    handleRequest(apiClientRawData.get(`reviews/${id}`));

export const createReview = async (data: any) =>
    handleRequest(apiClientRawData.post("reviews", data));

export const updateReview = async (id: string, data: any) =>
    handleRequest(apiClientRawData.put(`reviews/${id}`, data));

export const deleteReview = async (id: string) =>
    handleRequest(apiClientRawData.delete(`reviews/${id}`));
