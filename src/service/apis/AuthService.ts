import apiClientRawData from "./AxiosInstance/axiosInstanceRawData";

// Generic API request handler
const handleRequest = async <T>(
  request: Promise<any>
): Promise<T> => {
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

/* Authentication APIs */
/* Organization Authentication */
export const signUp = async (data: any) =>
  handleRequest(apiClientRawData.post("auth/register", data));

export const login = async (data: any) =>
  handleRequest(apiClientRawData.post("auth/login", data));

export const getProfile = async () =>
  handleRequest(apiClientRawData.get("auth/profile"));

export const updateProfile = async (data: any) =>
  handleRequest(apiClientRawData.put("auth/profile", data));
