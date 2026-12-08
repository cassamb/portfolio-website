import { IoMdFlower } from "react-icons/io"
import { NavLink, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import InfoCard from "./InfoCard"

const Navbar = () => {
  const [showCard, setShowCard] = useState(false);
  const [bgColor, setBgColor] = useState("bg-home");
  const [textColor, setTextColor] = useState("text-home");
  const location = useLocation();
  const baseLinkClass = "w-1/5 pb-2.5 text-center font-semibold border-b-4 transition-all duration-300"

  const updateTheme = () => {
    switch (location.pathname) {
      case "/about":
        setBgColor("bg-about");
        setTextColor("text-about");
        break;
      case "/experience":
        setBgColor("bg-experience");
        setTextColor("text-experience");
        break;
      case "/projects":
        setBgColor("bg-projects");
        setTextColor("text-projects");
        break;
      case "/interests":
        setBgColor("bg-interests");
        setTextColor("text-interests");
        break;
      default:
        setBgColor("bg-home");
        setTextColor("text-home");
        break;
    }
  }

  useEffect(()=> {updateTheme()}, [location]);

  return (
    <header className="flex gap-10">
      <button id="icon" onClick={() => setShowCard(true)} className={`${bgColor} p-3 rounded-4xl cursor-pointer transition-all duration-300 hover:scale-90`}>
        <IoMdFlower className="text-white text-2xl"/>
      </button>

      {showCard && (
        <div onClick={() => setShowCard(false)} className="fixed bg-black/50 min-h-screen z-9 w-screen flex justify-center items-center top-0 left-0">
          <InfoCard bgColor={bgColor} textColor={textColor}/>
        </div>
      )}

      <nav className="flex grow border-b border-accent">
        <NavLink to="/" className={({isActive}) => isActive ? `${baseLinkClass} border-home` : `${baseLinkClass} border-white hover:border-home`} end>Home</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? `${baseLinkClass} border-about` : `${baseLinkClass} border-white hover:border-about`}>About</NavLink>
        <NavLink to="/experience" className={({isActive}) => isActive ? `${baseLinkClass} border-experience` : `${baseLinkClass} border-white hover:border-experience`}>Experience</NavLink>
        <NavLink to="/projects" className={({isActive}) => isActive ? `${baseLinkClass} border-projects` : `${baseLinkClass} border-white hover:border-projects`}>Projects</NavLink>
        <NavLink to="/interests" className={({isActive}) => isActive ? `${baseLinkClass} border-interests` : `${baseLinkClass} border-white hover:border-interests`}>Interests</NavLink>
      </nav>
    </header>
  )
}

export default Navbar