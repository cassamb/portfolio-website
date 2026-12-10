import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdFlower } from "react-icons/io";

const InfoCard = ({bgColor = "bg-home", textColor = "text-home"}) => {
  return (
    <aside id="info-card" onClick={(e) => e.stopPropagation()} className='flex w-1/2 rounded-3xl shadow font-medium transition-all duration-300 animate-fadeIn'>
        <section className={`w-1/3 flex flex-col justify-center items-center gap-4 p-8 rounded-l-3xl text-white ${bgColor}`}>
            <h3 className="text-xl">Cassidy Ambrose</h3>
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white">
                <img className="w-full h-full object-cover" src="src\assets\images\profile-image.JPG" alt="Profile Image" />
            </div>
            <h4 className="text-xs">Software Engineer | she/her</h4>
            <div className="flex justify-center gap-4">
                <a href="https://github.com/cassamb" target="_blank" className="text-xl transition-all duration-300 hover:scale-90"><FaGithub/></a>
                <a href="http://www.linkedin.com/in/cassamb999" target="_blank" className="text-xl transition-all duration-300 hover:scale-90"><FaLinkedin/></a>
            </div>
        </section>
        <section className="w-2/3 flex flex-col gap-4 p-8 rounded-r-3xl text-sm bg-white">
            <p>I am an enthusiastic and versatile Software Engineer based in Miami, FL. I primarily build front-end web applications but also have professional experience building 2D and 3D games and general software applications. In my free time I like to create art, produce long and short form content with Full Bloom Dance Co., and dabble in graphic design.</p>
            <div className="mx-auto w-1/2">
                <h5 className="border-b-2 font-bold mb-1">Tech Stack</h5>
                <div className="flex gap-4">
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