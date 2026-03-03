import {useNavigate} from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col p-6 gap-6 items-center justify-center h-full">
            <h1 className="sm:text-2xl md:text-3xl lg:text-4xl text-center font-bold">
                Already logged in customer
            </h1>
            <button onClick={()=> {navigate("/orders")}} className="bg-secondary px-4 py-2 rounded-md">
                Proceed to orders page
            </button>
        </div>
    );
}