
export type OrderStatus = 'PENDING' | 'PARTIAL' | 'PAID' | 'CANCELLED';

export interface OrderDTO {
    id: number;
    customerName: string;
    customerEmail: string;
    totalAmount: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
}

export interface OrderRequest {
    customerName: string;
    customerEmail: string;
    totalAmount: number;
}

export type PaymentStatus = 'PENDING' | 'PAID' | 'OVERDUE';
export type PaymentMethod = 'THREE_INSTALLMENTS' | 'FOUR_INSTALLMENTS' | 'BANK_TRANSFER' | 'NONE';

export interface PaymentScheduleDTO {
    id: number;
    orderId: number;
    installmentNumber: number;
    dueDate: string;
    amount: number;
    feeAmount: number;
    status: PaymentStatus;
    paymentOption: PaymentMethod;
    createdAt: string;
    paidAt?: string;
}

export interface PaymentOptionRequest {
    orderId: number;
    paymentMethod: PaymentMethod;
}

export interface PaymentScheduleResponse {
    orderId: number;
    totalAmount: number;
    totalWithFees: number;
    feeAmount: number;
    installments: number;
    paymentSchedules: PaymentScheduleDTO[];
    message?: string;
}

export interface ApiError {
    message: string;
    status?: number;
}

export interface LayoutProps {
    children?: React.ReactNode;
}

export interface OrderCardProps {
    order: OrderDTO;
}

export interface PaymentScheduleCardProps {
    schedule: PaymentScheduleDTO;
    onMarkAsPaid?: (scheduleId: number) => void;
}

export interface StatusBadgeProps {
    status: OrderStatus | PaymentStatus;
    type: 'order' | 'payment';
}