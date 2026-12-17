import Badge from "./Badge"
import { FaHtml5, FaPython, FaJava, FaReact, FaGitAlt, FaBootstrap, FaSass, FaNodeJs, FaFigma, FaWindows, FaUnity } from "react-icons/fa"
import { IoLogoCss3} from "react-icons/io5"
import { SiCplusplus, SiLuau, SiVite, SiTailwindcss, SiVitest, SiChartdotjs, SiJson, SiFastapi, SiPostman, SiPhp, SiPostgresql, SiPrisma, SiExpress, SiEclipseide, SiIntellijidea, SiGooglecolab, SiJupyter, SiPycharm } from "react-icons/si"
import { TbBrandCSharp, TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbBrandAdobeIndesign } from "react-icons/tb"
import { BiLogoJavascript, BiLogoTypescript, BiLogoVisualStudio } from "react-icons/bi"
import { AiOutlineConsoleSql } from "react-icons/ai"
import { GrMysql } from "react-icons/gr"
import { DiVisualstudio } from "react-icons/di"

const SkillsContainer = () => {
    const subHeaderClass = "border-b border-white mb-1 font-semibold leading-7";
    const listClass = "flex flex-wrap gap-x-2.5 gap-y-1.5 md:gap-x-5";

  return (
    <aside className='flex flex-col w-full h-fit gap-y-4 p-5.5 text-xs rounded-3xl text-white bg-about md:p-7 md:text-sm lg:w-1/2 lg:gap-y-6'>
        <div>
            <h5 className={subHeaderClass}>Coding Languages</h5>
            <ul className={listClass}>
                <Badge icon={<FaHtml5/>} text={"HTML5"}/>
                <Badge icon={<IoLogoCss3/>} text={"CSS3"}/>
                <Badge icon={<BiLogoJavascript/>} text={"JavaScript (ES6+)"}/>
                <Badge icon={<BiLogoTypescript/>} text={"TypeScript"}/>
                <Badge icon={<FaPython/>} text={"Python"}/>
                <Badge icon={<FaJava/>} text={"Java"}/>
                <Badge icon={<SiCplusplus/>} text={"C++"}/>
                <Badge icon={<SiLuau/>} text={"Luau (Lua)"}/>
                <Badge icon={<TbBrandCSharp/>} text={"C#"}/>
            </ul>
        </div>
        <div>
            <h5 className={subHeaderClass}>Tools, Frameworks, & Libraries</h5>
            <ul className={listClass}>
                <Badge icon={<FaReact/>} text={"React.js"}/>
                <Badge icon={<SiVite/>} text={"Vite"}/>
                <Badge icon={<SiTailwindcss/>} text={"TailwindCSS"}/>
                <Badge icon={<FaGitAlt/>} text={"Git"}/>
                <Badge icon={<SiChartdotjs/>} text={"Chart.js"}/>
                <Badge icon={<SiVitest/>} text={"Vitest"}/>
                <Badge icon={<FaBootstrap/>} text={"Bootstrap"}/>
                <Badge icon={<FaSass/>} text={"Sass"}/>
            </ul>
        </div>
        <div>
            <h5 className={subHeaderClass}>Backend & API Technologies</h5>
            <ul className={listClass}>
                <Badge icon={<AiOutlineConsoleSql/>} text={"SQL"}/>
                <Badge icon={<SiJson/>} text={"JSON"}/>
                <Badge icon={<SiFastapi/>} text={"FastAPI"}/>
                <Badge icon={<SiPostman/>} text={"Postman"}/>
                <Badge icon={<SiPhp/>} text={"PHP"}/>
                <Badge icon={<GrMysql/>} text={"MySQL"}/>
                <Badge icon={<SiPostgresql/>} text={"PostgreSQL"}/>
                <Badge icon={<SiPrisma/>} text={"Prisma ORM"}/>
                <Badge icon={<FaNodeJs/>} text={"Node.js"}/>
                <Badge icon={<SiExpress/>} text={"Express.js"}/>
            </ul>
        </div>
        <div className="hidden md:block">
            <h5 className={subHeaderClass}>Design</h5>
            <ul className={listClass}>
                <Badge icon={<FaFigma/>} text={"Figma"}/>
                <Badge icon={<TbBrandAdobeIllustrator/>} text={"Adobe Illustrator 2022"}/>
                <Badge icon={<TbBrandAdobePhotoshop/>} text={"Adobe Photoshop 2022"}/>
                <Badge icon={<TbBrandAdobeIndesign/>} text={"Adobe InDesign 2022"}/>
            </ul>
        </div>
        <div className="hidden md:block">
            <h5 className={subHeaderClass}>Platforms & IDEs</h5>
            <ul className={listClass}>
                <Badge icon={<FaWindows/>} text={"Windows"}/>
                <Badge icon={<DiVisualstudio/>} text={"Visual Studio"}/>
                <Badge icon={<BiLogoVisualStudio/>} text={"Visual Studio Code"}/>
                <Badge icon={<SiEclipseide/>} text={"Eclipse"}/>
                <Badge icon={<SiIntellijidea/>} text={"IntelliJ"}/>
                <Badge icon={<SiGooglecolab/>} text={"Google Colab"}/>
                <Badge icon={<SiJupyter/>} text={"Jupyter"}/>
                <Badge icon={<SiPycharm/>} text={"PyCharm"}/>
                <Badge icon={<FaUnity/>} text={"Unity"}/>
            </ul>
        </div>
    </aside>
  )
}

export default SkillsContainer