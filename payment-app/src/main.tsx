import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import NotFound from "./pages/404.tsx";
import Orders from "./pages/orders/orders.tsx";
import OrderDetails from "./pages/orders/orders-details.tsx";
import Home from "./pages/home.tsx";
import queryClient from "./services/query-client.tsx";
import {QueryClientProvider } from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import CreateOrder from "./pages/orders/create-order.tsx";
import ProcessPayment from "./pages/payments/process-payment.tsx";
import OrderSchedules from "./pages/payments/payment-schedules/schedules-page.tsx";
createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<App/>}>
                        <Route index element={<Home/>}/>
                        <Route path="orders" element={<Orders/>}/>
                        <Route path="orders/:orderId/schedules" element={<OrderSchedules/>}/>
                        <Route path="orders/:orderId" element={<OrderDetails/>}/>
                        <Route path="create-order" element={<CreateOrder />} />
                        <Route path="orders/process-payment/:orderId" element={<ProcessPayment/>}/>
                    </Route>
                    <Route path="/404" element={<NotFound/>}/>
                    <Route path="*" element={<Navigate to="/404" replace/>}/>
                </Routes>
            </BrowserRouter>
        <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    </StrictMode>,
)
