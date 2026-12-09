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
  return (
    <aside className='flex flex-col w-1/2 h-fit gap-y-6 p-8 rounded-3xl text-white bg-about'>
        <div>
            <h5 className='border-b border-white mb-1 text-sm font-semibold leading-7'>Coding Languages</h5>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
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
            <h5 className='border-b border-white mb-1 text-sm font-semibold leading-7'>Tools, Frameworks, & Libraries</h5>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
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
            <h5 className='border-b border-white mb-1 text-sm font-semibold leading-7'>Backend & API Technologies</h5>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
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
        <div>
            <h5 className='border-b border-white mb-1 text-sm font-semibold leading-7'>Design</h5>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                <Badge icon={<FaFigma/>} text={"Figma"}/>
                <Badge icon={<TbBrandAdobeIllustrator/>} text={"Adobe Illustrator 2022"}/>
                <Badge icon={<TbBrandAdobePhotoshop/>} text={"Adobe Photoshop 2022"}/>
                <Badge icon={<TbBrandAdobeIndesign/>} text={"Adobe InDesign 2022"}/>
            </ul>
        </div>
        <div>
            <h5 className='border-b border-white mb-1 text-sm font-semibold leading-7'>Platforms & IDEs</h5>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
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