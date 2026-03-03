import {Link, useParams} from 'react-router-dom';
import PaymentSchedules from '../../../components/payment/payments-schedules.tsx';

const OrderSchedules = () => {
    const {orderId} = useParams<{orderId: string}>();

    return (
        <div className="space-y-6 p-4">
            <div className="bg-foreground rounded-lg shadow-md p-6 mt-4">
                <h2 className="text-xl font-semibold  mb-4">Payment Schedules</h2>
                <PaymentSchedules orderId ={orderId}/>
            </div>

            <div className="flex space-x-3">
                <Link
                    to="/orders"
                    className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium  bg-foreground hover:bg-gray-200 dark:hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                >
                    ← Back to Order
                </Link>
            </div>
        </div>
    );
};

export default OrderSchedules;