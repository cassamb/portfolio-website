import { IoMdFlower } from "react-icons/io"
import SkillsContainer from "../components/SkillsContainer"

const AboutPage = () => {
  return (
    <section className="flex flex-col gap-y-8 w-full h-full md:gap-y-10 lg:gap-y-0 lg:justify-between">
      <h1 className="w-full font-semibold text-xl py-2 text-center self-center rounded-4xl text-white bg-about md:text-2xl md:w-70 md:self-start lg:w-80 xl:py-2.5">ABOUT ME</h1>
      <div className="flex flex-col-reverse gap-y-6 overflow-y-auto lg:flex-row lg:gap-x-8 lg:h-5/6 lg:pr-8">
        <div className="flex flex-col w-full gap-y-4 text-sm animate-fadeIn md:text-base lg:w-1/2">
          <p>I started my programming journey as a sophomore in high school where I was introduced to HTML, CSS, and JavaScript. The experience stuck with me so much that I went on to pursue Computer Science in college.</p>
          <p>Over the years, I've studied the ins and outs of today's core programming languages, developed projects spanning a variety of technical domains, and mastered foundational programming concepts and software engineering practices.</p>
          <div>
            <p className="mb-1.5">Today, I primarily engineer web applications using the following technologies:</p>
            <div className="flex gap-x-6 pl-2 md:pl-4 lg:pl-6 lg:gap-x-8">
              <ul className="list-none flex flex-col gap-y-0.5">
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>React.js</li>
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>JavaScript <span className="hidden md:inline">(ES6+)</span></li>
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>TypeScript</li>
              </ul>
              <ul className="list-none flex flex-col gap-y-0.5">
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>HTML5</li>
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>CSS3</li>
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>TailwindCSS</li>
              </ul>
            </div>
          </div>
          <p>More recently, I've been integrating more API and backend-focused technologies into my projects and general workflow in an effort to expand and solidify my existing knowledge.</p>
        </div>
        <SkillsContainer/>
      </div>
    </section>
  )
}

export default AboutPage