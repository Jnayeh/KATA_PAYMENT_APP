import './App.css'
import {Link, Outlet} from "react-router-dom";

function App() {

  return (
    <>
    <div className="flex flex-row flex-nowrap items-center justify-center h-screen">
      <aside className="w-1/3 min-w-64 bg-foreground min-h-screen">
        <h2 className="p-2 text-2xl font-bold">Customer Information</h2>
        <nav className="flex flex-col p-4">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <Link to="/orders">Orders</Link>
            </li>
          </ul>
        </nav>
      </aside>
      <main className="bg-background w-2/3 h-screen">
        <Outlet/>
      </main>
    </div>
    </>
  )
}

export default App
