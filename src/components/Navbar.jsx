import { IoMdFlower } from "react-icons/io"
import { NavLink } from "react-router-dom"

const Navbar = () => {
  const baseLinkClass = "w-1/5 pb-2.5 text-center font-semibold border-b-4 transition-all duration-300"

  return (
    <header className="flex gap-10">
      <button className="bg-home p-3 rounded-4xl cursor-pointer transition-all duration-300 hover:scale-90">
        <IoMdFlower className="text-white text-2xl"/>
      </button>
      <nav className="flex grow border-b border-accent">
        <NavLink to="/" className={({isActive}) => isActive ? `${baseLinkClass} border-home` : `${baseLinkClass} border-white hover:border-home`}>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? `${baseLinkClass} border-about` : `${baseLinkClass} border-white hover:border-about`}>About</NavLink>
        <NavLink to="/experience" className={({isActive}) => isActive ? `${baseLinkClass} border-experience` : `${baseLinkClass} border-white hover:border-experience`}>Experience</NavLink>
        <NavLink to="/projects" className={({isActive}) => isActive ? `${baseLinkClass} border-projects` : `${baseLinkClass} border-white hover:border-projects`}>Projects</NavLink>
        <NavLink to="/interests" className={({isActive}) => isActive ? `${baseLinkClass} border-interests` : `${baseLinkClass} border-white hover:border-interests`}>Interests</NavLink>
      </nav>
    </header>
  )
}

export default Navbar