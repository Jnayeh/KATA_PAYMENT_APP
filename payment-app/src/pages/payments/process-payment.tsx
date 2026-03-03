import {type ChangeEvent, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {useMutation, useQuery} from '@tanstack/react-query';
import type {OrderDTO, PaymentMethod, PaymentOptionRequest, PaymentScheduleResponse} from "../../types";
import {api} from "../../services/api-service.ts";
import queryClient from "../../services/query-client.tsx";
import {bank_fee, four_fee, installment_max, three_fee} from "../../services/config/config.ts";
import React from 'react';

interface PaymentMethodOption {
    value: PaymentMethod;
    label: string;
    fees:string;
    description: string;
    min: number | undefined,
    max: number| undefined
}

const PAYMENT_METHODS: PaymentMethodOption[] = [
    {
        value: 'THREE_INSTALLMENTS', label: '3 Installments', description: 'Split into 3 monthly payments', fees: three_fee,
        min: installment_max,
        max: undefined
    },
    {
        value: 'FOUR_INSTALLMENTS', label: '4 Installments', description: 'Split into 4 monthly payments', fees: four_fee,
        min: installment_max,
        max: undefined
    },
    {
        value: 'BANK_TRANSFER', label: 'Bank Transfer', description: 'Pay via bank transfer', fees: bank_fee,
        min: undefined,
        max: installment_max
    }
];

interface FormData {
    orderId: string;
    paymentMethod: PaymentMethod;
}

const ProcessPayment = () => {
    const {orderId} = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const [formData, setFormData] = useState<FormData>({
        orderId: orderId ?? '',
        paymentMethod: "NONE"
    });

    // Fetch pending orders
    const {data: orders = [], isLoading: fetchingOrders} = useQuery({
        queryKey: ['orders', 'unpaid'],
        queryFn: async () => {
            const allOrders: OrderDTO[] = await api.getOrders();
            return allOrders.filter(order => order.status != "PAID" && order.id == Number(orderId));
        },
    });
    const {data: schedules = [], isLoading: fetchingSchedules} = useQuery({
        queryKey: ['schedules', orderId],
        queryFn: () => api.getPaymentSchedules(Number(orderId)),
        enabled: !!orderId,
    });

    // Process payment mutation
    const processPaymentMutation = useMutation({
        mutationFn: (paymentData: PaymentOptionRequest) => api.processPayment(paymentData),
        onSuccess: () => {
            // Reset form
            setFormData({orderId: orderId ?? '', paymentMethod: 'NONE'});
        },
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const paymentData: PaymentOptionRequest = {
            orderId: parseInt(formData.orderId),
            paymentMethod: formData.paymentMethod
        };
        processPaymentMutation.mutate(paymentData);
    };

    const viewOrderDetails = (): void => {
        queryClient.invalidateQueries({queryKey: ['schedules', orderId]});
        navigate(`/orders/${orderId}`);
    };

    if (fetchingOrders) return <div className="loading">Loading orders...</div>;

    if (!fetchingOrders && orders.length === 0 ) {
        return (<div className="w-full h-screen text-center flex flex-col gap-2 items-center justify-center">
            <p className="font-bold text-4xl">ORDER IS PAID</p>
            <button onClick={()=> {navigate(-1)}} className="text-2xl">Go back</button>
        </div>)
    } else if (!fetchingSchedules && schedules.length > 0 ) {
        return (<div className="w-full h-screen text-center flex flex-col gap-2 items-center justify-center">
            <p className="font-bold text-4xl">ORDER IS ALREADY PROCESSED</p>
            <button onClick={()=> {navigate(-1)}} className="text-2xl">Go back</button>
        </div>)
    }
    return (
        <div className="max-w-2xl mx-auto bg-background ">
            <div className="bg-foreground rounded-lg shadow-md p-8 m-4">
                <h1 className="text-3xl font-bold  mb-6">Process Payment</h1>

                {processPaymentMutation.isError && (
                    <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
                        <p className="text-red-700">{(processPaymentMutation.error as Error).message}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label>Payment Method:</label>
                        <div className="block text-sm font-medium  mb-1">
                            {PAYMENT_METHODS.map(method => (
                                <React.Fragment key={method.value}>
                                    <label key={method.value} className="flex gap-2 mt-4">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value={method.value}
                                            checked={formData.paymentMethod === method.value}
                                            onChange={handleChange}
                                            disabled={processPaymentMutation.isPending || 
                                                !((method.max == undefined || method.max >= orders[0].totalAmount)
                                                    && (method.min == undefined || method.min <= orders[0].totalAmount))
                                            }
                                        />
                                        <div className="method-details">
                                            <span className="method-name">{method.label}</span>
                                        </div>
                                    </label>
                                    <span className="ms-3">{method.description} with {method.fees} fee</span>
                                </React.Fragment>

                            ))}
                        </div>
                    </div>
                    { !processPaymentMutation.data && (
                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate(`/orders/${orderId}`)}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium  hover:bg-gray-50 dark:hover:text-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            disabled={processPaymentMutation.isPending}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processPaymentMutation.isPending || formData.paymentMethod == "NONE"}
                            className="px-4 py-2 bg-green-500 text-white rounded-md text-sm font-medium hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            {processPaymentMutation.isPending ? 'Processing...' : 'Process Payment'}
                        </button>
                    </div>
                    )}
                </form>

                {processPaymentMutation.data && (
                    <PaymentResult
                        result={processPaymentMutation.data}
                        onViewDetails={viewOrderDetails}
                    />
                )}
            </div>
        </div>
    );
};

interface PaymentResultProps {
    result: PaymentScheduleResponse;
    onViewDetails: () => void;
}

const PaymentResult = ({result, onViewDetails}: PaymentResultProps) => {
    return (
        <div className="payment-result">
            <h2 className="text-xl font-bold  mt-4">Payment Processed Successfully!</h2>

            <div className="result-summary">
                <p><strong>Order ID:</strong> #{result.orderId}</p>
                <p><strong>Total Amount:</strong> ${result.totalAmount?.toFixed(2)}</p>
                <p><strong>Total with Fees:</strong> ${result.totalWithFees?.toFixed(2)}</p>
                <p><strong>Fee Amount:</strong> ${result.feeAmount?.toFixed(2)}</p>
                <p><strong>Installments:</strong> {result.installments}</p>
                {result.message && <p className="m-2 font-bold dark:text-green-500 text-green-700">{result.message}</p>}
            </div>

            <h3 className="text-lg font-bold ">Payment Schedules Created:</h3>
            <div >
                <table className="w-full text-left table-auto min-w-max">
                    <thead>
                    <tr>
                        <th>Installment</th>
                        <th>Due Date</th>
                        <th>Amount</th>
                        <th>Fee</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>
                    </thead>
                    <tbody>
                    {result.paymentSchedules?.sort((a,b)=> a.id - b.id).map(schedule => {
                        const total = schedule.amount + (schedule.feeAmount || 0);
                        return (
                            <tr key={schedule.id}>
                                <td>{schedule.installmentNumber}</td>
                                <td>{new Date(schedule.dueDate).toLocaleDateString()}</td>
                                <td>${schedule.amount?.toFixed(2)}</td>
                                <td>${schedule.feeAmount?.toFixed(2)}</td>
                                <td>${total.toFixed(2)}</td>
                                <td>
                    <span className={`status-badge ${schedule.status.toLowerCase()}`}>
                      {schedule.status}
                    </span>
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
                <button
                    type="button"
                    onClick={onViewDetails}
                    className="px-4 py-2 bg-green-500 text-white rounded-md text-sm font-medium hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                    View Order Details
                </button>
            </div>
        </div>
    );
};

export default ProcessPayment;