import MainContainer from "../components/MainContainer";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <MainContainer>
        <Navbar/>
        <section className="flex flex-col h-6/7">
          <Outlet/>
        </section>
      </MainContainer>
    </>
  )
}

export default MainLayout