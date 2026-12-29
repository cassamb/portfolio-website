import { FaRegFolder } from "react-icons/fa"
import { FaGithub } from "react-icons/fa"

const Card = ({children, title, icon, description, link, isVertical = false}) => {
  return (
    <>
      { isVertical == true ? (
        <article className={`justify-between bg-interests transition-all duration-200 hover:-translate-y-2 md:w-7/25 lg:w-3/10`}>
          <h3 className="flex border-b-2 border-interests-dark items-center pb-1.5 text-sm font-semibold lg:text-lg xl:text-xl">{title}</h3>
          <div className="flex justify-center self-center p-3 rounded-full text-xl text-interests bg-white lg:text-2xl xl:p-4 xl:text-3xl">{icon}</div>
          <p className="text-sm lg:text-base xl:text-lg">{description}</p>
          {children}
        </article>
        ) : (
        <article className={`justify-center bg-projects md:w-8/9`}>
          <header className="flex items-center justify-between pb-2 border-b-2 border-projects-dark">
            <h3 className="flex items-center font-semibold md:gap-x-2.5 lg:text-xl"><FaRegFolder className="hidden md:inline text-2xl"/>{title}</h3>
            <a href={link} target="_blank" className="text-lg hover:scale-90 lg:text-2xl"><FaGithub/></a>
          </header>
          <p className="text-sm text-accent lg:text-base">{description}</p>
          <ul className="flex overflow-x-auto gap-x-3.5">
            {children} 
          </ul>
        </article>
        )
      }
    </>
  )
}

export default Card