import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <>
      <div className="flex flex-col justify-between w-8/9 h-9/10 max-h-full my-auto p-12 rounded-4xl bg-white">
        <Navbar/>
        <main className="flex flex-col h-6/7">
          <Outlet/>
        </main>
      </div>
    </>
  )
}

export default MainLayout