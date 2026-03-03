import './App.css'
import {Outlet} from "react-router-dom";
import Navbar from "./components/nav-bar.tsx";

function App() {

  return (
    <>
    <div className="flex flex-row flex-nowrap items-center justify-center h-screen">
      <Navbar/>
      <main className="bg-background w-2/3 min-h-screen h-full overflow-y-auto ">
        <Outlet/>
      </main>
    </div>
    </>
  )
}

export default App
