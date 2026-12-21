import Card from "../components/Card"
import { BsVectorPen, BsPalette } from "react-icons/bs"
import { FaArrowRight } from "react-icons/fa6"
import { HiOutlineCamera } from "react-icons/hi"
import { NavLink } from "react-router-dom"

const InterestsPage = () => {
  const linkClass = "interests-link flex items-center self-end gap-x-1.5 h-7 px-4 rounded-2xl text-xs font-medium text-interests-dark bg-white lg:gap-x-2 lg:h-8 lg:text-sm xl:px-5 xl:text-base";

  return (
    <section className="page-content">
      <h1 className="w-full font-semibold text-xl py-2 text-center self-center rounded-4xl text-white bg-interests md:text-2xl md:w-70 md:self-start lg:w-80 xl:text-3xl xl:py-2.25">INTERESTS</h1>
      
      <div className="flex flex-col gap-y-6 overflow-y-auto md:flex-row md:gap-y-0 md:overflow-y-hidden md:h-5/6 md:pt-2 md:justify-between">
        <Card title={"Graphic Design"} icon={<BsVectorPen/>} description={"Graphic design has been a continued interest of mine since college. In fact, I designed the background of this website!"} isVertical={true}>
          <a href="https://drive.google.com/file/d/19eB3bZXK3MSXiMUc63bcyJT3t-G5CmI5/view?usp=sharing" target="_blank" rel="noopener noreferrer" className={linkClass}>Portfolio<FaArrowRight/></a>
        </Card>
        <Card title={"Content Creation"} icon={<HiOutlineCamera/>} description={"I work with Full Bloom Dance Co. to produce the team's long and short form content on YouTube, TikTok, and Instagram."} isVertical={true}>
          <a href="https://linktr.ee/fullbloomdanceco" target="_blank" className={linkClass}>Explore <FaArrowRight/></a>
        </Card>
        <Card title={"Art"} icon={<BsPalette/>} description={"Over the years, I've created recreational and commissioned artworks exploring various genres and using diverse mediums."} isVertical={true}>
          <NavLink to="/gallery" className={linkClass}>Gallery <FaArrowRight/></NavLink>
        </Card>
      </div>
    </section>
  )
}

export default InterestsPage