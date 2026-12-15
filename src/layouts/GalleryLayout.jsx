import MainContainer from "../components/MainContainer";
import { Outlet } from "react-router-dom";
import { IoMdFlower } from "react-icons/io";

const GalleryLayout = () => {
  return (
    <>
      <MainContainer bgColor="bg-interests">
        <Outlet/>
      </MainContainer>
      <footer className="absolute bottom-3 flex items-center gap-x-2 text-xs text-about font-medium"><IoMdFlower/>Designed & Built by Cassidy Ambrose<IoMdFlower/></footer>
    </>
  )
}

export default GalleryLayout