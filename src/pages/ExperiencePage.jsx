import { IoMdFlower } from "react-icons/io"
import { useState } from "react"
import JobDescription from "../components/JobDescription";

const ExperiencePage = () => {
  const [activeTab, setActiveTab] = useState("srcg");
  const mobileLinkClass = "w-1/2 pb-3 text-center border-b-4";
  const linkClass = "lg:w-full lg:h-12 lg:text-left lg:border-b-0 lg:border-r-4 hover:scale-90";

  const listClass = "grid grid-cols-12 pl-4 text-sm leading-6 sm:grid-cols-15 md:grid-cols-20 md:text-base lg:grid-cols-25 xl:grid-cols-30 2xl:grid-cols-35";
  const bulletClass = "col-span-1 mt-1.25 text-experience";
  const itemClass = "col-span-11 sm:col-span-14 md:col-span-19 lg:col-span-24 xl:col-span-29 2xl:col-span-34"

  const updateActiveTab = (e) => {
    if (e.target.id != activeTab) { // if we click the current tab and a different tab is already active ...
      const currentActiveTab = document.getElementById(activeTab);
      currentActiveTab.classList.remove("border-experience");
      currentActiveTab.classList.add("border-white", "hover:border-experience");

      e.target.classList.remove("border-white", "hover:border-experience");
      e.target.classList.add("border-experience");

      setActiveTab(e.target.id);
    }
  };

  return (
    <section className="page-content">
      <h1 className="w-full font-semibold text-xl py-2 text-center self-center rounded-4xl text-white bg-experience md:text-2xl md:w-70 md:self-start lg:w-80 xl:text-3xl xl:py-2.25">EXPERIENCE</h1>

      <div className="flex flex-col gap-y-6 overflow-y-auto lg:flex-row lg:gap-x-10 lg:h-5/6">
        <nav className="flex flex-row text-sm border-b border-accent lg:w-1/9 lg:flex-col lg:border-b-0 lg:border-r xl:1/10">
          <button id="srcg" onClick={updateActiveTab} className={`font-semibold ${mobileLinkClass} ${linkClass} border-experience`}>SRCG</button>
          <button id="code-ninjas" onClick={updateActiveTab} className={`font-semibold ${mobileLinkClass} ${linkClass} border-white hover:border-experience`}>Code Ninjas</button>
        </nav>

        {activeTab == "srcg" &&
          <section className="flex flex-col gap-y-6 overflow-y-auto lg:grow lg:gap-y-8 lg:pr-8 lg:w-4/5">
            <JobDescription role={"Full-Stack Software Engineer"} company={"Sentinel Risk Compliance Group"} website={"https://sentinelriskcg.com/"} duration={"MAY 2026 - JULY 2026"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Designed the decoupled frontend-backend architecture for the RiskNavigator™ compliance application.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Implemented the final prototype as a functional, client-facing dashboard for asset-level risk assessment as well as SOC2 and HIPAA compliance scoring.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Refactored the SentinelRiskIQ™ codebase and built the Python REST API responsible for facilitating client communication with the engine</li>
              </ul>
            </JobDescription>
            <JobDescription role={"Beta Tester"} company={"Sentinel Risk Compliance Group"} website={"https://sentinelriskcg.com/"} duration={"APRIL 2026 - MAY 2026"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Tested three iterations of the SentinelRiskIQ™ engine and RiskNavigator™ compliance dashboard prototypes.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Monitored prototypes' behavior across devices, debugged source code, validated business logic, and provided additional UX feedback.</li>
              </ul>
            </JobDescription>
          </section>}

        {activeTab == "code-ninjas" &&
          <section className="flex flex-col gap-y-6 overflow-y-auto lg:grow lg:gap-y-8 lg:pr-8 lg:w-4/5">
            <JobDescription role={"Lead Instructor (Sensei)"} company={"Code Ninjas"} website={"https://www.codeninjas.com/fl-fort-lauderdale"} duration={"MAY 2022 - DECEMBER 2022"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Collaborated with upper management to monitor student progress, oversee the duties of subordinates, curate weekly lesson plans for seasonal coding workshops, design infographics and presentations for special event promotions.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Generated additional documentation and alternative JavaScript code to supplement high complexity projects with instructions lacking depth and/or clarity.</li>
              </ul>
            </JobDescription>
            <JobDescription role={"Game Programming Instructor (Sensei)"} company={"Code Ninjas"} website={"https://www.codeninjas.com/fl-fort-lauderdale"} duration={"JANUARY 2021 - DECEMBER 2022"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Taught students (ages 5 - 14) enrolled in the JR program, CREATE program, and seasonal camps/workshops core programming concepts, scripting, game physics, 3D modeling, incremental project development, and asset design.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Pair programmed with students daily, playtested project submissions, evaluated code on the basis of correctness, efficiency, and readability, and provided personalized verbal and written constructive feedback.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Performed code reviews with fellow instructors to master content and identify learning gaps within the base curriculum.</li>
              </ul>
            </JobDescription>
          </section>}
      </div>
    </section>
  )
}

export default ExperiencePage