import { IoMdFlower } from "react-icons/io"
import SkillsContainer from "../components/SkillsContainer"

const AboutPage = () => {
  return (
    <section className="flex flex-col justify-between h-full animate-fadeIn">
      <h1 className="font-semibold text-3xl text-white text-center w-80 py-2 rounded-4xl bg-about">ABOUT ME</h1>
      <div className="flex gap-x-8 h-5/6 pr-12 overflow-y-auto">
        <div className="flex flex-col gap-y-4 w-1/2 animate-fadeIn">
          <p>I started my programming journey as a sophomore in high school where I was introduced to HTML, CSS, and JavaScript. The experience stuck with me and I enjoyed it so much that I went on to pursue Computer Science in college.</p>
          <p>Over the years, I've studied the ins and outs of today's core programming languages, developed projects spanning a variety of technical domains, and mastered foundational programming concepts and software engineering practices.</p>
          <div>
            <p className="mb-1">Today, I primarily engineer web applications using the following technologies:</p>
            <div className="flex gap-x-8">
              <ul className="list-none">
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>React.js</li>
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>JavaScript (ES6+)</li>
                  <li className="flex items-center gap-1"><IoMdFlower className="text-about"/>TypeScript</li>
              </ul>
              <ul className="list-none">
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