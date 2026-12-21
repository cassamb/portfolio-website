import { FaRegFolder } from "react-icons/fa"
import { FaGithub } from "react-icons/fa"

const Card = ({children, title, icon, description, link, isVertical = false, alignment = ""}) => {
  return (
    <>
    { isVertical == true ? (
      <div className={`flex flex-col justify-between gap-y-3.5 w-3/10 rounded-4xl p-8 pt-6 text-white bg-interests animate-fadeIn transition-all duration-200 hover:-translate-y-2`}>
        <h3 className="flex gap-2.5 border-b-2 border-interests-dark items-center leading-10 text-xl font-semibold">{title}</h3>
        <div className="flex justify-center items-center self-center w-15 h-15 rounded-full text-3xl text-interests bg-white">{icon}</div>
        <p>{description}</p>
        {children}
      </div>
      ) : (
        <div className={`flex flex-col justify-center gap-y-3.5 rounded-3xl p-6 text-white bg-projects animate-fadeIn ${alignment} lg:w-8/9 lg:rounded-4xl lg:p-8`}>
          <div className="flex items-center justify-between pb-2 border-b-2 border-projects-dark">
            <h3 className="flex items-center font-semibold md:gap-x-2.5 lg:text-xl"><FaRegFolder className="hidden md:inline text-2xl"/>{title}</h3>
            <a href={link} target="_blank" className="text-lg hover:scale-90 lg:text-2xl"><FaGithub/></a>
          </div>
          <p className="text-sm text-accent lg:text-base">{description}</p>
          <div className="flex overflow-x-auto gap-x-3.5">
            {children} 
          </div>
        </div>
      )
    }
    </>
    
  )
}

export default Card