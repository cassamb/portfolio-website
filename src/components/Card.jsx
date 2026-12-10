import { FaRegFolder } from "react-icons/fa"
import { FaGithub } from "react-icons/fa"

const Card = ({children, title, description, link, alignment = ""}) => {
  return (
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

export default Card