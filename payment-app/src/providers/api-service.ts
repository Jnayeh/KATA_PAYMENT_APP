import axios, {type AxiosInstance, AxiosError } from 'axios';
import type {
    OrderDTO,
} from '../types';

class ApiService {
    private api: AxiosInstance;

    constructor() {
        this.api = axios.create({
            baseURL: 'http://localhost:8080/api',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // Response interceptor for error handling
        this.api.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                const message = error.response?.data || error.message || 'API call failed';
                return Promise.reject({ message, status: error.response?.status });
            }
        );
    }

    // Orders
    async getOrders(): Promise<OrderDTO[]> {
        const response = await this.api.get<OrderDTO[]>('/orders');
        return response.data;
    }

}

export const api = new ApiService();