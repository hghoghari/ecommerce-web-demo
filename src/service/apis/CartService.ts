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

export const getCart = async () =>
    handleRequest(apiClientRawData.get("cart"));

export const addToCart = async (productId: string, quantity: number) =>
    handleRequest(apiClientRawData.post("cart", { productId, quantity }));

export const removeFromCart = async (productId: string) =>
    handleRequest(apiClientRawData.delete(`cart/${productId}`));
export const updateCartItem = async (productId: string, quantity: number) =>
    handleRequest(apiClientRawData.put(`cart/${productId}`, { quantity }));

export const clearCart = async () =>
    handleRequest(apiClientRawData.delete("cart"));
