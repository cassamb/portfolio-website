import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdFlower } from "react-icons/io";

const InfoCard = ({bgColor = "bg-home", textColor = "text-home"}) => {
  return (
    <article onClick={(e) => e.stopPropagation()} className='flex flex-col w-7/10 min-w-2xs max-w-xs rounded-3xl shadow font-medium md:w-1/2 lg:flex-row lg:min-w-3xl'>
        <header className={`flex flex-col justify-center items-center gap-4 p-7 rounded-t-3xl text-white ${bgColor} md:p-8 lg:w-2/5 lg:rounded-l-3xl lg:rounded-r-none`}>
            <h3 className="text-lg lg:text-xl">Cassidy Ambrose</h3>
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white lg:w-25 lg:h-25">
                <img className="w-full h-full object-cover" src="src\assets\images\profile-image.JPG" alt="Profile Image" />
            </div>
            <small className="text-xs font-medium lg:text-sm">Software Engineer | she/her</small>
            <div className="flex justify-center gap-4 text-xl lg:text-2xl">
                <a href="https://github.com/cassamb" target="_blank" className="hover:scale-90"><FaGithub/></a>
                <a href="http://www.linkedin.com/in/cassamb999" target="_blank" className="hover:scale-90"><FaLinkedin/></a>
            </div>
        </header>
        <section className="flex flex-col items-center gap-y-4 rounded-b-2xl p-7 text-xs bg-white lg:flex-col lg:w-2/3 lg:rounded-r-3xl lg:rounded-l-none lg:p-8 lg:text-sm">
            <p className="w-5/6 sm:w-4/5 lg:w-full">I am a Software Engineer based in Miami, FL that builds front-end web applications, 2D and 3D games, and system software. <span className="hidden lg:inline"> In my free time I dabble in a little graphic design, art, and content creation with Full Bloom Dance Co.</span></p>
            <div className="w-5/6 sm:w-4/5 lg:w-3/5">
                <h4 className="border-b-2 font-bold mb-1">Tech Stack</h4>
                <div className="flex justify-around lg:gap-x-4">
                    <ul className="tech-list">
                        <li><IoMdFlower className={textColor}/>React.js</li>
                        <li><IoMdFlower className={textColor}/>HTML5</li>
                        <li><IoMdFlower className={textColor}/>CSS3</li>
                    </ul>
                    <ul className="tech-list">
                        <li><IoMdFlower className={textColor}/>TailwindCSS</li>
                        <li><IoMdFlower className={textColor}/>JavaScript (ES6+)</li>
                        <li><IoMdFlower className={textColor}/>TypeScript</li>
                    </ul>
                </div>
            </div>
        </section>
    </article>
  )
}

export default InfoCard