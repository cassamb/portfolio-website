import Card from "../components/Card"
import Badge from "../components/Badge"
import { FaHtml5, FaReact, FaGitAlt, FaBootstrap, FaJava } from "react-icons/fa"
import { SiVite, SiTailwindcss } from "react-icons/si"
import { BiLogoJavascript, BiLogoTypescript} from "react-icons/bi"
import { FaArrowRight } from "react-icons/fa6"

const ProjectsPage = () => {
  const linkClass = "items-center gap-x-2 pr-0.75 text-sm text-projects font-bold xl:text-base";
  return (
    <>
      <header className="flex justify-between">
        <h1 className="bg-projects main-heading">PROJECTS</h1>
        <a id="projects-link" href="https://github.com/cassamb" target="_blank" className={`${linkClass} hidden md:flex`}>View All Projects <FaArrowRight/></a>
      </header>
      
      <ul className="list-none flex flex-col gap-y-6 overflow-y-auto lg:gap-x-10 lg:pr-10">
        <li>
          <Card title={"Dictionary App"} description={"Web application enabling users to generate, search, and define any one-word input through the consumption of several third-party REST APIs including the Random Words API and Free Dictionary API."} link={"https://github.com/cassamb/dictionary-app"}>
            <Badge icon={<FaReact/>} text={"React.js"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<SiVite/>} text={"Vite"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<SiTailwindcss/>} text={"TailwindCSS"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<BiLogoTypescript/>} text={"TypeScript"} bgColor={"bg-white"} textColor={"text-projects"}/>
          </Card>
        </li>
        <li className="md:flex md:justify-end">
          <Card title={"ACCE LMS"} description={"Web-based learning system providing students with content appropriate to their current mastery as determined by educator-designed assessments. Collaborated with middleware and backend engineers to developed and integrate the front-end components."} link={"https://github.com/barrage125/ACCE-Web-Based-Learning-System"}>
            <Badge icon={<FaHtml5/>} text={"HTML5"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<FaBootstrap/>} text={"Bootstrap"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<BiLogoJavascript/>} text={"JavaScript"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<FaGitAlt/>} text={"Git"} bgColor={"bg-white"} textColor={"text-projects"}/>
          </Card>
        </li>
        <li>
          <Card title={"Kpop Guessing Game"} description={"Fullstack flashcard quiz application allowing users to test their ability to identify prominent K-pop groups by their respective profile images. Originally developed in 2019 using HTML5, CSS3, JavaScript, and AJAX on the client side and MySQL, SQL, and PHP for backend processes. Refactored with TailwindCSS, TypeScript, React.js, and Vite."} link={"https://github.com/cassamb/kpop-guessing-game"}>
            <Badge icon={<FaReact/>} text={"React.js"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<SiVite/>} text={"Vite"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<SiTailwindcss/>} text={"TailwindCSS"} bgColor={"bg-white"} textColor={"text-projects"}/>
            <Badge icon={<BiLogoTypescript/>} text={"TypeScript"} bgColor={"bg-white"} textColor={"text-projects"}/>
          </Card>
        </li>
        <li className="md:flex md:justify-end">
          <Card title={"Java Banking System"} description={"Bank account simulation of a college student over the course of an academic year written in Java. Implemented low-level OS programming techniques including multithreading, concurrency, and semaphores."} link={"https://github.com/cassamb/java-banking-system"}>
            <Badge icon={<FaJava/>} text={"Java"} bgColor={"bg-white"} textColor={"text-projects"}/>
          </Card>
        </li>
      </ul>
      <a id="projects-link" href="https://github.com/cassamb" target="_blank" className={`${linkClass} flex self-end md:hidden`}>View All Projects <FaArrowRight/></a>
    </>
  )
}

export default ProjectsPage