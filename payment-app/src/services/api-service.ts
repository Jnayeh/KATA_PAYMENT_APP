import axios, {type AxiosInstance, AxiosError } from 'axios';
import type {
    OrderDTO, OrderRequest, PaymentOptionRequest, PaymentScheduleDTO, PaymentScheduleResponse,
} from '../types';
console.log('All Vite env vars:', import.meta.env);
const VITE_API_URL = import.meta.env.VITE_API_URL ?? "NOTSET";

class ApiService {
    private api: AxiosInstance;
    constructor() {
        this.api = axios.create({
            baseURL: VITE_API_URL,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.api.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                const message = error.response?.data || error.message || 'API call failed';
                return Promise.reject({ message, status: error.response?.status });
            }
        );
    }

    async getOrders(): Promise<OrderDTO[]> {
        const response = await this.api.get<OrderDTO[]>('/orders');
        return response.data;
    }
    async createOrder(orderData: OrderRequest): Promise<OrderDTO> {
        const response = await this.api.post<OrderDTO>('/orders', orderData);
        return response.data;
    }
    async getPaymentSchedules(orderId: number): Promise<PaymentScheduleDTO[]> {
        const response = await this.api.get<PaymentScheduleDTO[]>(`/payments/orders/${orderId}/schedules`);
        return response.data;
    }

    async processPayment(paymentData: PaymentOptionRequest): Promise<PaymentScheduleResponse> {
        const response = await this.api.post<PaymentScheduleResponse>('/payments/process', paymentData);
        return response.data;
    }

    async markAsPaid(scheduleId: number): Promise<PaymentScheduleDTO> {
        const response = await this.api.put<PaymentScheduleDTO>(`/payments/schedules/${scheduleId}/pay`);
        return response.data;
    }
}

export const api = new ApiService();