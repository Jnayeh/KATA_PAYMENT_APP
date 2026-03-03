import {useQuery} from '@tanstack/react-query';
import {api} from "../../services/api-service.ts";
import OrderCard, { OrderCardButtons } from "../../components/order-card.tsx";
import {useNavigate} from "react-router-dom";

const Orders = () => {
    const navigate = useNavigate();
    const {data: orders = [], isLoading, error} = useQuery({
        queryKey: ['orders'],
        queryFn: () => api.getOrders(),
    });

    if (isLoading) return <div className="text-2xl flex items-center justify-center text-center font-bold h-screen">Loading orders...</div>;
    if (error) return <div className="text-2xl items-center justify-center text-center font-bold text-red-700">{(error as Error).message}</div>;

    return (
        <div>
            <h1 className="text-4xl font-bold p-4">Orders</h1>
            <button className="bg-green-500  p-2 px-4 font-bold rounded-md ms-3" onClick={()=>{navigate("/create-order")}}>
                make an order
            </button>

            {orders.length === 0 ? (
                <p className="text-2xl text-center mt-8">No orders found</p>
            ) : (
                <div className="grid-template">
                    {orders.map((order) => (
                        <OrderCard key={order.id} order={order}>
                            <OrderCardButtons order={order}/>
                        </OrderCard>
                    ))}
                </div>
            )}
        </div>
    );
};


export default Orders;