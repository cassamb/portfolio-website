import MainContainer from "../components/MainContainer";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { IoMdFlower } from "react-icons/io";

const MainLayout = () => {
  return (
    <>
      <MainContainer>
        <Navbar/>
        <section className="flex flex-col h-6/7">
          <Outlet/>
        </section>
      </MainContainer>
      <footer className="absolute bottom-3 flex items-center gap-x-2 text-xs text-about font-medium"><IoMdFlower/>Designed & Built by Cassidy Ambrose<IoMdFlower/></footer>
    </>
  )
}

export default MainLayout