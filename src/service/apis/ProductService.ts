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

export const getProducts = async (
    page = 1,
    limit = 12,
    category = "",
    search = "",
    minPrice = "",
    maxPrice = "",
    sort = "",
    featured = false,
    seller = ""
) => {
    return apiClientRawData.get("/products", {
        params: {
            page,
            limit,
            category: category || undefined,
            search: search || undefined,
            minPrice: minPrice || undefined,
            maxPrice: maxPrice || undefined,
            sort: sort || undefined,
            featured: featured ? "true" : undefined,
            seller: seller || undefined,
        },
    });
};


export const getProductById = async (id: string) =>
    handleRequest(apiClientRawData.get(`products/${id}`));

export const createProduct = async (data: any) =>
    handleRequest(apiClientRawData.post("products", data));

export const updateProduct = async (id: string, data: any) =>
    handleRequest(apiClientRawData.put(`products/${id}`, data));

export const deleteProduct = async (id: string) =>
    handleRequest(apiClientRawData.delete(`products/${id}`));
