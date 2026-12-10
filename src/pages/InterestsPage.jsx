import Card from "../components/Card"
import { BsVectorPen, BsPalette } from "react-icons/bs"
import { FaArrowRight } from "react-icons/fa6"
import { HiOutlineCamera } from "react-icons/hi"

const InterestsPage = () => {
  const buttonClass = "flex items-center self-end gap-2 h-8 w-fit px-4 rounded-2xl text-sm font-medium text-interests-dark bg-white cursor-pointer transition-all duration-200 hover:scale-95";

  return (
    <section className="flex flex-col justify-between h-full animate-fadeIn">
      <h1 className="font-semibold text-3xl text-white text-center w-80 py-2 rounded-4xl bg-interests">INTERESTS</h1>
      
      <div className="flex justify-between h-5/6 pt-2 overflow-y-auto md:overflow-y-hidden">
        <Card title={"Graphic Design"} icon={<BsVectorPen/>} description={"I studied a bit of graphic design while in undergrad and it has continued to be an interest of mine."} isVertical={true}>
          <button className={buttonClass}>View Portfolio <FaArrowRight/></button>
        </Card>
        <Card title={"Content Creation"} icon={<HiOutlineCamera/>} description={"I work with Full Bloom Dance Co. to produce the team's long and short form content on YouTube, TikTok, and Instagram."} isVertical={true}>
          <button className={buttonClass}>Explore <FaArrowRight/></button>
        </Card>
        <Card title={"Art"} icon={<BsPalette/>} description={"I studied art briefly in high school as well as college and have created artworks using various traditional mediums."} isVertical={true}>
          <button className={buttonClass}>View Gallery <FaArrowRight/></button>
        </Card>
      </div>
    </section>
  )
}

export default InterestsPage