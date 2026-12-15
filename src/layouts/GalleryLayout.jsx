import MainContainer from "../components/MainContainer";
import { Outlet } from "react-router-dom";

const GalleryLayout = () => {
  return (
    <MainContainer bgColor="bg-interests">
      <Outlet/>
    </MainContainer>
  )
}

export default GalleryLayout