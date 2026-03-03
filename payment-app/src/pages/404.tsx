import {useNavigate} from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();
    return (
        <main className="flex flex-col p-6 gap-6 items-center justify-center h-screen bg-background">
            <h1 className="text-4xl text-center font-bold">
                PAGE NOT FOUND
            </h1>
            <button onClick={() => {navigate(-1)}} className="bg-amber-600 text-gray-100 px-4 py-2 rounded-md">
                Go back
            </button>
        </main>
    );
}