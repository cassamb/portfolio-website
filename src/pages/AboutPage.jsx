import { IoMdFlower } from "react-icons/io"
import SkillsContainer from "../components/SkillsContainer"

const AboutPage = () => {
  return (
    <>
      <h1 className="bg-about main-heading">ABOUT ME</h1>
      <section className="flex flex-col gap-y-6 overflow-y-auto lg:flex-row lg:gap-x-8 lg:h-5/6 lg:pr-8">
        <div className="flex flex-col w-full gap-y-4 text-sm animate-fadeIn md:text-base lg:w-1/2">
          <p>My journey started in 2015 when I was a sophomore in high school and unsure of what I wanted to do once I graduated. I took Web Design as a one-off elective in hopes of finding my niche and was introduced to web programming with JavaScript, HTML, and CSS. I didn't think much of it until I wrote and executed my first line of code and it made me feel like the main character in the pilot episode of a TV show who just used their powers for the first time. The feeling was unfamiliar and a little overwhelming, but my intuition was telling me this was something I needed to explore.</p>
          <p>That experience is so precious to me because it helped me discover my love for programming and gave me the push I needed to pursue Computer Science. Over the years, I've studied the ins and outs of today's core programming languages, developed projects spanning a variety of technical domains, and mastered foundational programming concepts and software engineering practices.</p>
          <div>
            <p className="mb-1.5">Today, I primarily engineer front-end web applications using the following technologies:</p>
            <div className="flex gap-x-6 pl-2 md:pl-4 lg:pl-6 lg:gap-x-8">
              <ul className="tech-list gap-y-0.5">
                <li><IoMdFlower className="text-about"/>React.js</li>
                <li><IoMdFlower className="text-about"/>JavaScript <span className="hidden md:inline">(ES6+)</span></li>
                <li><IoMdFlower className="text-about"/>TypeScript</li>
              </ul>
              <ul className="tech-list gap-y-0.5">
                <li><IoMdFlower className="text-about"/>HTML5</li>
                <li><IoMdFlower className="text-about"/>CSS3</li>
                <li><IoMdFlower className="text-about"/>TailwindCSS</li>
              </ul>
            </div>
          </div>
          <p>More recently, I've been building REST APIs and integrating more backend technologies into my projects and general workflow in an effort to expand and solidify my existing knowledge.</p>
        </div>
        <SkillsContainer/>
      </section>
    </>
  )
}

export default AboutPage