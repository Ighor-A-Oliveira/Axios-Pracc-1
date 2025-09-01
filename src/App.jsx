import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar"

function App() {

  return (
    <div className="font-blinker text-2xl bg-black min-h-screen">
      <Navbar/>
      <div className="max-w-[1000px] my-[2rem] mx-auto text-gray-100 px-[2rem]">
        <Outlet/>
      </div>
    </div>
  )
}

export default App
