import {Link} from "react-router-dom";
import type {OrderDTO} from "../types";
import type {PropsWithChildren} from "react";

const OrderCard = ({ order , children}: PropsWithChildren<{ order: OrderDTO }>) => {
    return (
        <div className="border min-w-64 border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow bg-foreground">
            <h3 className="text-xl font-semibold  mb-3">Order #{order.id}</h3>
            <div className="space-y-2 text-sm">
                <p><span className="font-medium ">Customer:</span> {order.customerName}</p>
                <p><span className="font-medium ">Email:</span> {order.customerEmail}</p>
                <p><span className="font-medium ">Amount:</span>
                    <span className="text-green-600 font-semibold ml-1">${order.totalAmount?.toFixed(2)}</span>
                </p>
                <div className="flex items-center">
                    <span className="font-medium  mr-2">Status: </span>
                    status={order.status}
                </div>
                <p><span className="font-medium ">Created:</span> {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>

            {children}
        </div>
    );
};
export const OrderCardButtons = ({ order}: { order: OrderDTO }) => {
    return(
        <div className="mt-4 flex gap-2">
            <Link
                to={`/orders/${order.id}`}
                className="flex-1 text-center p-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition"
            >
                View Details
            </Link>
            <Link
                to={`/orders/${order.id}/schedules`}
                className="flex-1 text-center p-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition"
            >
                Schedules
            </Link>
        </div>
    )
}
export default OrderCard;
