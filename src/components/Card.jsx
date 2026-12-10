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
      <div className={`flex flex-col justify-center gap-y-3.5 w-8/9 rounded-4xl p-8 text-white bg-projects animate-fadeIn ${alignment}`}>
        <div className="flex items-center justify-between pb-2 border-b-2 border-projects-dark">
            <h3 className="flex gap-2.5 items-center text-xl font-semibold"><FaRegFolder className="text-2xl"/>{title}</h3>
            <a href={link} target="_blank" className="text-2xl transition-all duration-300 hover:scale-90"><FaGithub/></a>
        </div>
        <p className="text-accent">{description}</p>
        <div className="flex gap-x-3.5">
          {children} 
        </div>
      </div>
    )
    }
    </>
    
  )
}

export default Card