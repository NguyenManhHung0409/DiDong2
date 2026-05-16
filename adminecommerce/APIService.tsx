// import axios, { AxiosResponse } from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const API_URL = "http://192.168.1.4:8080/api";

// async function getToken(): Promise<string | null> {
//   return await AsyncStorage.getItem('jwt-token');
// }

// export async function callApi(
//   endpoint: string,
//   method: string,
//   data: any = null
// ): Promise<AxiosResponse<any>> {
//   const token = await getToken();

//   return axios({
//     method,
//     url: `${API_URL}/${endpoint}`,
//     data,
//     headers: {
//       'Authorization': token ? `Bearer ${token}` : '',
//     }
//   });
// }

// export function GET_ALL(endpoint: string): Promise<AxiosResponse<any>> {
//   return callApi(endpoint, "GET");
// }

// export function GET_PAGE(
//   endpoint: string,
//   page: number = 0,
//   size: number = 10,
//   categoryId: string | null = null
// ): Promise<AxiosResponse<any>> {
//   let url = `${endpoint}?page=${page}&size=${size}`;
//   if (categoryId != null) {
//     url += `&categoryId=${categoryId}`;
//   }
//   return callApi(url, "GET");
// }

// export function GET_ID(endpoint: string, id: string | number): Promise<AxiosResponse<any>> {
//   return callApi(`${endpoint}/${id}`, "GET");
// }

// export function POST_ADD(endpoint: string, data: any): Promise<AxiosResponse<any>> {
//   return callApi(endpoint, "POST", data);
// }

// export function PUT_EDIT(endpoint: string, data: any): Promise<AxiosResponse<any>> {
//   return callApi(endpoint, "PUT", data);
// }

// export function DELETE_ID(endpoint: string, id: string | number): Promise<AxiosResponse<any>> {
//   return callApi(`${endpoint}/${id}`, "DELETE");
// }

// export function GET_IMG(endpoint: string, imgName: string): string {
//   // http://localhost:8080/api/public/products/image/bcff5da9-7714-45eb-99b5-625ca8835341.png
//   return `${API_URL}/public/${endpoint}/image/${imgName}`;
// }

// export async function POST_LOGIN(email: string, password: string): Promise<boolean> {
//   try {
//     const response = await axios.post(`${API_URL}/login`, { email, password });
//     const token = response.data["jwt-token"];

//     if (token) {
//       await AsyncStorage.setItem("jwt-token", token);
//       await AsyncStorage.setItem("user-email", email);
//       console.log("user-email", email);

//       const userResponse = await GET_ID('public/users/email', encodeURIComponent(email));
//       const cartId = userResponse.data.cart.cartId;
//       await AsyncStorage.setItem("cart-id", String(cartId));
//       return true;
//     } else {
//       return false;
//     }
//   } catch (error) {
//     console.error("Login error:", error);
//     return false;
//   }
// }

