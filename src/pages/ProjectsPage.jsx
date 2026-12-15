import Card from "../components/Card"
import Badge from "../components/Badge"
import { FaHtml5, FaReact, FaGitAlt, FaBootstrap, FaJava } from "react-icons/fa"
import { SiVite, SiTailwindcss } from "react-icons/si"
import { BiLogoJavascript, BiLogoTypescript} from "react-icons/bi"
import { FaArrowRight } from "react-icons/fa6"

const ProjectsPage = () => {
  return (
    <section className="flex flex-col justify-between h-full animate-fadeIn">
      <div className="flex justify-between">
        <h1 className="font-semibold text-3xl text-white text-center w-80 py-2 rounded-4xl bg-projects">PROJECTS</h1>
        <a id="projects-link" href="https://github.com/cassamb" target="_blank" className="flex items-center gap-x-2 pr-0.75 font-bold text-projects">View All Projects <FaArrowRight/></a>
      </div>
      
      <div className="flex flex-col gap-y-10 h-5/6 pr-10 overflow-y-auto">
        <Card title={"Dictionary App"} description={"Web application enabling users to generate, search, and define any one-word input through the consumptions of several third-party APIs including the Random Words API and Free Dictionary API."} link={"https://github.com/cassamb/dictionary-app"}>
          <Badge icon={<FaReact/>} text={"React.js"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<SiVite/>} text={"Vite"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<SiTailwindcss/>} text={"TailwindCSS"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<BiLogoTypescript/>} text={"TypeScript"} bgColor={"bg-white"} textColor={"text-projects"}/>
        </Card>
        <Card title={"ACCE Learning Management System"} description={"Web-based learning system providing students with content appropriate to their current mastery as determined by educator-designed assessments. Collaborated with middleware and backend engineers to developed and integrate the front-end components of the application."} link={"https://github.com/barrage125/ACCE-Web-Based-Learning-System"} alignment={"self-end"}>
          <Badge icon={<FaHtml5/>} text={"HTML5"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<FaBootstrap/>} text={"Bootstrap"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<BiLogoJavascript/>} text={"JavaScript"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<FaGitAlt/>} text={"Git"} bgColor={"bg-white"} textColor={"text-projects"}/>
        </Card>
        <Card title={"Kpop Guessing Game (KGG)"} description={"Fullstack flashcard quiz application allowing users to test their ability to visually identify popular K-pop groups by their respective profile images. Originally developed in 2019 using HTML5, CSS3, JavaScript, and AJAX on the client side and MySQL, SQL, and PHP for backend processes. Refactored with TailwindCSS, TypeScript, React.js, and Vite."} link={"https://github.com/cassamb/kpop-guessing-game"}>
          <Badge icon={<FaReact/>} text={"React.js"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<SiVite/>} text={"Vite"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<SiTailwindcss/>} text={"TailwindCSS"} bgColor={"bg-white"} textColor={"text-projects"}/>
          <Badge icon={<BiLogoTypescript/>} text={"TypeScript"} bgColor={"bg-white"} textColor={"text-projects"}/>
        </Card>
        <Card title={"Java Banking System"} description={"Bank account simulation of a college student over the course of an academic year written in Java. Implemented low-level OS programming techniques including multithreading, concurrency, and semaphores."} link={"https://github.com/cassamb/java-banking-system"} alignment="self-end">
          <Badge icon={<FaJava/>} text={"Java"} bgColor={"bg-white"} textColor={"text-projects"}/>
        </Card>
      </div>
    </section>
  )
}

export default ProjectsPage