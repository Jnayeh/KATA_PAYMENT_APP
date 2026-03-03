import {Link, useParams} from 'react-router-dom';
import {useQuery} from '@tanstack/react-query';
import {api} from "../../services/api-service.ts";
import OrderCard from "../../components/order-card.tsx";
import PaymentSchedules from "../../components/payment/payments-schedules.tsx";

const OrderDetails = () => {
    const {orderId} = useParams<{orderId: string}>();

    const {data: orders = [], isLoading: isOrderLoading} = useQuery({
        queryKey: ['orders'],
        queryFn: () => api.getOrders(),
    });


    const order = orders.find(o => o.id === Number(orderId));

    if (isOrderLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="text-2xl flex items-center justify-center text-center font-bold h-screen">Loading order
                    ...
                </div>
                ;
            </div>
        );
    }


    if (!order) {
        return (
            <div className="text-center py-12">
                <h3 className="text-lg font-medium ">Order not found</h3>
            </div>
        );
    }

    return (
        <div className="space-y-6 p-4">
            <h1 className="text-3xl font-bold  mb-2">Order #{order.id} Details</h1>
            <OrderCard order={order}/>
            <div className="bg-foreground rounded-lg shadow-md p-6 mt-4">
                <h2 className="text-xl font-semibold  mb-4">Payment Schedules</h2>
                <PaymentSchedules orderId ={orderId}/>
            </div>

            <div className="flex space-x-3">
                <Link
                    to="/orders"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium  bg-foreground hover:bg-gray-200 dark:hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                >
                    ← Back to Orders
                </Link>
                <Link
                    to={`/orders/process-payment/${order.id}`}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                >
                    Process Payment
                </Link>
            </div>
        </div>
    );
};

export default OrderDetails;