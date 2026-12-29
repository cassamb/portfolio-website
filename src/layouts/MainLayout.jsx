import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { IoMdFlower } from "react-icons/io";

const MainLayout = () => {
  return (
    <>
      <main className="bg-white gap-y-6">
        <Navbar/>
        <section className="flex flex-col gap-y-6 h-9/10 lg:h-6/7 xl:h-9/10">
          <Outlet/>
        </section>
      </main>
      <footer><IoMdFlower/>Designed & Built by Cassidy Ambrose<IoMdFlower/></footer>
    </>
  )
}

export default MainLayout