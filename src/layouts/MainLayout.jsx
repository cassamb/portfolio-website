import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <>
      <div className="flex flex-col gap-10 w-19/20 h-full my-10 p-12 rounded-4xl bg-white">
        <Navbar/>
        <main className="flex flex-col my-auto">
          <Outlet/>
        </main>
      </div>
    </>
  )
}

export default MainLayout