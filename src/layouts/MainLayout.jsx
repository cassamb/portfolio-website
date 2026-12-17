import MainContainer from "../components/MainContainer";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { IoMdFlower } from "react-icons/io";

const MainLayout = () => {
  return (
    <>
      <MainContainer>
        <Navbar/>
        <section className="flex flex-col h-8/9 lg:h-6/7">
          <Outlet/>
        </section>
      </MainContainer>
      <footer><IoMdFlower/>Designed & Built by Cassidy Ambrose<IoMdFlower/></footer>
    </>
  )
}

export default MainLayout