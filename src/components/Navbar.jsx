import { IoMdFlower, IoMdMenu } from "react-icons/io"
import { NavLink, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import InfoCard from "./InfoCard"

const Navbar = () => {
  const [showCard, setShowCard] = useState(false);
  const [showMobile, setShowMobile] = useState(false);
  const [bgColor, setBgColor] = useState("bg-home");
  const [textColor, setTextColor] = useState("text-home");
  const location = useLocation();
  
  const mobileOverlayClass = "fixed bg-black/50 min-h-screen z-9 w-screen flex justify-center items-center top-0";
  const mobileMenuClass = "fixed rounded-l-3xl overflow-y-hidden z-10 top-0 w-1/2 min-h-screen flex flex-col pt-30 bg-white transition-all duration-350 ease-in-out";
  const mobileLinkClass = "block w-full pl-8 py-4 text-sm font-semibold border-l-4 hover:scale-95";
  const baseLinkClass = "w-1/5 border-b-4 hover:scale-90";

  const updateTheme = () => {
    let favicon = document.getElementById("favicon");

    switch (location.pathname) {
      case "/about":
        setBgColor("bg-about");
        setTextColor("text-about");
        favicon.href = "/favicon-about.ico";
        break;
      case "/experience":
        setBgColor("bg-experience");
        setTextColor("text-experience");
        favicon.href = "/favicon-experience.ico";
        break;
      case "/projects":
        setBgColor("bg-projects");
        setTextColor("text-projects");
        favicon.href = "/favicon-projects.ico";
        break;
      case "/interests":
        setBgColor("bg-interests");
        setTextColor("text-interests");
        favicon.href = "/favicon-interests.ico";
        break;
      case "/gallery":
        favicon.href = "/favicon-interests.ico";
        break;
      default:
        setBgColor("bg-home");
        setTextColor("text-home");
        favicon.href = "/favicon-home.ico";
        break;
    }
  }

  useEffect(()=> {updateTheme()}, [location]);

  return (
    <header className="flex justify-between md:gap-10">
      <button id="icon" onClick={() => setShowCard(true)} className={`${bgColor} p-2 rounded-full hover:scale-90 md:p-2.5 lg:p-3`}>
        <IoMdFlower className="text-white text-lg md:text-xl lg:text-2xl"/>
      </button>

      <button onClick={() => setShowMobile((prevState => !prevState))} className={`${textColor} hover:scale-90 md:hidden`}>
        {!showMobile && <IoMdMenu className="text-2xl"/>}
      </button>

      {showMobile ? (
        <div onClick={() => setShowMobile(false)} className={`${mobileOverlayClass} left-0 md:hidden`}>
          <nav className={`${mobileMenuClass} right-0`}>
            <NavLink to="/" className={({isActive}) => isActive ? `${mobileLinkClass} border-home` : `${mobileLinkClass} border-white hover:border-home`} end>Home</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? `${mobileLinkClass} border-about` : `${mobileLinkClass} border-white hover:border-about`}>About</NavLink>
            <NavLink to="/experience" className={({isActive}) => isActive ? `${mobileLinkClass} border-experience` : `${mobileLinkClass} border-white hover:border-experience`}>Experience</NavLink>
            <NavLink to="/projects" className={({isActive}) => isActive ? `${mobileLinkClass} border-projects` : `${mobileLinkClass} border-white hover:border-projects`}>Projects</NavLink>
            <NavLink to="/interests" className={({isActive}) => isActive ? `${mobileLinkClass} border-interests` : `${mobileLinkClass} border-white hover:border-interests`}>Interests</NavLink>
          </nav>
        </div>
      ) : (
        <div className={`${mobileOverlayClass} -right-full md:hidden`}>
          <nav className={`${mobileMenuClass} -right-full items-center`}>
            <NavLink to="/" className={mobileLinkClass}>Home</NavLink>
            <NavLink to="/about" className={mobileLinkClass}>About</NavLink>
            <NavLink to="/experience" className={mobileLinkClass}>Experience</NavLink>
            <NavLink to="/projects" className={mobileLinkClass}>Projects</NavLink>
            <NavLink to="/interests" className={mobileLinkClass}>Interests</NavLink>
          </nav>
        </div>
      )}

      {showCard && (
        <div onClick={() => setShowCard(false)} className="fixed bg-black/50 min-h-screen z-9 w-screen flex justify-center items-center top-0 left-0">
          <InfoCard bgColor={bgColor} textColor={textColor}/>
        </div>
      )}

      <nav className="hidden grow text-sm text-center font-semibold border-b border-accent md:flex lg:text-base">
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