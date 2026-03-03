import React, {type ChangeEvent, useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useMutation, useQueryClient} from '@tanstack/react-query';
import type {OrderRequest} from "../../types";
import {api} from "../../services/api-service.ts";

interface FormData extends OrderRequest {
    customerName: string;
    customerEmail: string;
    totalAmount: number;
}

const CreateOrder: React.FC = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [formData, setFormData] = useState<FormData>({
        customerName: '',
        customerEmail: '',
        totalAmount: 0
    });

    const mutation = useMutation({
        mutationFn: (newOrder: OrderRequest) => api.createOrder(newOrder),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['orders']});
            navigate("/orders");
        },
        onError: (error: Error) => {
            alert('Failed to create order: ' + error.message);
        },
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'totalAmount' ? parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        const orderData: OrderRequest = {
            ...formData,
            totalAmount: Number(formData.totalAmount)
        };
        mutation.mutate(orderData);
    };

    return (
        <div className="max-w-2xl mx-auto bg-background ">
            <div className="bg-foreground rounded-lg shadow-md p-8 m-4">
                <h1 className="text-3xl font-bold  mb-6">Create New Order</h1>

                {mutation.isError && (
                    <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
                        <p className="text-red-700">{(mutation.error as Error).message}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="customerName" className="block text-sm font-medium  mb-1">
                            Customer Name *
                        </label>
                        <input
                            type="text"
                            id="customerName"
                            name="customerName"
                            value={formData.customerName}
                            onChange={handleChange}
                            required
                            minLength={1}
                            disabled={mutation.isPending}
                            className="w-full px-3 py-2 border bg-background border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="Enter customer name"
                        />
                    </div>

                    <div>
                        <label htmlFor="customerEmail" className="block text-sm font-medium  mb-1">
                            Customer Email *
                        </label>
                        <input
                            type="email"
                            id="customerEmail"
                            name="customerEmail"
                            value={formData.customerEmail}
                            onChange={handleChange}
                            required
                            disabled={mutation.isPending}
                            className="w-full px-3 py-2 border bg-background border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="customer@example.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="totalAmount" className="block text-sm font-medium  mb-1">
                            Total Amount ($) *
                        </label>
                        <input
                            type="number"
                            id="totalAmount"
                            name="totalAmount"
                            value={formData.totalAmount || ''}
                            onChange={handleChange}
                            required
                            min="0.01"
                            step="0.01"
                            disabled={mutation.isPending}
                            className="w-full px-3 py-2 border bg-backgroundborder-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                            placeholder="0.00"
                        />
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/orders')}
                            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium  hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            disabled={mutation.isPending}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={mutation.isPending}
                            className="px-4 py-2 bg-green-500 text-white rounded-md text-sm font-medium hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                        >
                            {mutation.isPending ? (
                                <span className="flex items-center"> Creating...</span>
                            ) : 'Create Order'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateOrder;