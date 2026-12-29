import { Outlet } from "react-router-dom";
import { IoMdFlower } from "react-icons/io";

const GalleryLayout = () => {
  return (
    <>
      <main className="bg-interests gap-y-4">
        <h1 className="font-semibold text-white text-center text-2xl md:text-3xl xl:text-4xl">ART GALLERY</h1>
        <Outlet/>
      </main>
      <footer><IoMdFlower/>Designed & Built by Cassidy Ambrose<IoMdFlower/></footer>
    </>
  )
}

export default GalleryLayout