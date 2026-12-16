import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdFlower } from "react-icons/io";

const InfoCard = ({bgColor = "bg-home", textColor = "text-home"}) => {
  return (
    <aside id="info-card" onClick={(e) => e.stopPropagation()} className='flex flex-col w-7/10 min-w-2xs max-w-xs rounded-3xl shadow font-medium transition-all duration-300 animate-fadeIn md:w-1/2 lg:flex-row lg:min-w-3xl'>
        <section className={`flex flex-col justify-center items-center gap-4 p-7 rounded-t-3xl text-white ${bgColor} md:p-8 lg:w-1/3 lg:rounded-l-3xl lg:rounded-r-none`}>
            <h3 className="text-lg md:text-xl">Cassidy Ambrose</h3>
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white">
                <img className="w-full h-full object-cover" src="src\assets\images\profile-image.JPG" alt="Profile Image" />
            </div>
            <h4 className="text-xs md:text-sm">Software Engineer | she/her</h4>
            <div className="flex justify-center gap-4 text-xl">
                <a href="https://github.com/cassamb" target="_blank" className="hover:scale-90"><FaGithub/></a>
                <a href="http://www.linkedin.com/in/cassamb999" target="_blank" className="hover:scale-90"><FaLinkedin/></a>
            </div>
        </section>
        <section className="flex flex-col items-center gap-y-4 rounded-b-2xl p-7 text-xs bg-white lg:flex-col lg:w-2/3 lg:rounded-r-3xl lg:rounded-l-none lg:p-8 lg:text-sm">
            <p className="w-5/6 text-center sm:w-4/5 lg:w-full lg:text-left"><span className="hidden lg:inline">I am an enthusiastic and versatile Software Engineer based in Miami, FL. </span>I primarily build front-end web applications but also have professional experience building 2D and 3D games and general software applications.<span className="hidden lg:inline"> In my free time I like to create art, produce long and short form content with Full Bloom Dance Co., and dabble in graphic design.</span></p>
            <div className="w-5/6 sm:w-4/5 lg:w-3/5">
                <h5 className="border-b-2 font-bold mb-1">Tech Stack</h5>
                <div className="flex justify-around lg:gap-x-4">
                    <ul className="list-none">
                        <li className="flex items-center gap-1"><IoMdFlower className={textColor}/>React.js</li>
                        <li className="flex items-center gap-1"><IoMdFlower className={textColor}/>HTML5</li>
                        <li className="flex items-center gap-1"><IoMdFlower className={textColor}/>CSS3</li>
                    </ul>
                    <ul className="list-none">
                        <li className="flex items-center gap-1"><IoMdFlower className={textColor}/>TailwindCSS</li>
                        <li className="flex items-center gap-1"><IoMdFlower className={textColor}/>JavaScript (ES6+)</li>
                        <li className="flex items-center gap-1"><IoMdFlower className={textColor}/>TypeScript</li>
                    </ul>
                </div>
            </div>
        </section>
    </aside>
  )
}

export default InfoCard