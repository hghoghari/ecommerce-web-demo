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

export const getCategories = async () =>
    handleRequest(apiClientRawData.get("categories"));

export const getCategoryById = async (id: string) =>
    handleRequest(apiClientRawData.get(`categories/${id}`));

export const createCategory = async (data: any) =>
    handleRequest(apiClientRawData.post("categories", data));

export const updateCategory = async (id: string, data: any) =>
    handleRequest(apiClientRawData.put(`categories/${id}`, data));

export const deleteCategory = async (id: string) =>
    handleRequest(apiClientRawData.delete(`categories/${id}`));
