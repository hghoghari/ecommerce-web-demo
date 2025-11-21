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

export const getOrders = async () =>
    handleRequest(apiClientRawData.get("orders"));

export const getOrderById = async (id: string) =>
    handleRequest(apiClientRawData.get(`orders/${id}`));

export const createOrder = async (data: any) =>
    handleRequest(apiClientRawData.post("orders", data));

export const updateOrderStatus = async (id: string, status: string) =>
    handleRequest(apiClientRawData.put(`orders/${id}/status`, { status }));
