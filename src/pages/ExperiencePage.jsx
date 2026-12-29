import { IoMdFlower } from "react-icons/io"
import { useState } from "react"
import JobDescription from "../components/JobDescription";

const ExperiencePage = () => {
  const [activeTab, setActiveTab] = useState("srcg");

  const listClass = "grid grid-cols-12 pl-4 gap-y-1.5 text-sm leading-6 sm:grid-cols-15 md:grid-cols-20 md:text-base md:leading-7 lg:grid-cols-25 xl:grid-cols-30 2xl:grid-cols-35";
  const bulletClass = "col-span-1 mt-1.25 text-experience md:mt-1.5";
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
    <>
      <h1 className="bg-experience main-heading">EXPERIENCE</h1>

      <section className="flex flex-col gap-y-6 overflow-y-auto lg:flex-row lg:gap-x-10 lg:h-5/6">
        <nav className="flex flex-row text-sm border-b border-accent lg:w-1/9 lg:flex-col lg:border-b-0 lg:border-r xl:1/10">
          <button id="srcg" onClick={updateActiveTab} className="border-experience hover:scale-90">SRCG</button>
          <button id="code-ninjas" onClick={updateActiveTab} className="border-white hover:border-experience hover:scale-90">Code Ninjas</button>
        </nav>

        {activeTab == "srcg" &&
          <ul className="flex flex-col gap-y-6 overflow-y-auto lg:grow lg:gap-y-8 lg:pr-8 lg:w-4/5 animate-fadeIn">
            <JobDescription role={"Full-Stack Software Engineer"} company={"Sentinel Risk Compliance Group"} website={"https://sentinelriskcg.com/"} duration={"MAY 2026 - JULY 2026"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Designed and implemented the RiskNavigator™ compliance application's decoupled frontend-backend software architecture.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Translated the design mockup into a functional, client-facing React.js dashboard for SOC2 and HIPAA compliance scoring, asset-level risk assessment, and NIST Cybersecurity Framework (CSF) function summaries.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Refactored the SentinelRiskIQ™ engine and built the REST API essential for facilitating communications between the application's React.js frontend and Python backend.</li>
              </ul>
            </JobDescription>
            <JobDescription role={"Beta Tester"} company={"Sentinel Risk Compliance Group"} website={"https://sentinelriskcg.com/"} duration={"APRIL 2026 - MAY 2026"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Identified, reported, and resolved  logic and syntactic errors for three SentinelRiskIQ™ engine prototypes.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Monitored RiskNavigator™ compliance dashboard prototypes' behavior across devices and provided additional UI/UX feedback to project manager. </li>
              </ul>
            </JobDescription>
          </ul>}

        {activeTab == "code-ninjas" &&
          <ul className="flex flex-col gap-y-6 overflow-y-auto lg:grow lg:gap-y-8 lg:pr-8 lg:w-4/5 animate-fadeIn">
            <JobDescription role={"Lead Instructor (Sensei)"} company={"Code Ninjas"} website={"https://www.codeninjas.com/fl-fort-lauderdale"} duration={"MAY 2022 - DECEMBER 2022"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Monitored students' weekly progress, communicated the progression with parents, and recommended additional resources to address specific problem areas and aid learning retention. </li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Generated additional documentation and alternative JavaScript code to supplement high complexity projects and learning gaps within the base curriculum.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Conducted code reviews with subordinates, delegated tasks, and supervised their one-on-one and small group lessons with students.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Collaborated with management to curate weekly lesson plans for seasonal coding workshops, design infographics and presentations for special event promotions.</li>
              </ul>
            </JobDescription>
            <JobDescription role={"Game Programming Instructor (Sensei)"} company={"Code Ninjas"} website={"https://www.codeninjas.com/fl-fort-lauderdale"} duration={"JANUARY 2021 - DECEMBER 2022"}>
              <ul className={listClass}>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Taught students (ages 5 - 14) enrolled in the JR program, CREATE program, and seasonal camps/workshops core programming concepts, scripting, game physics, 3D modeling, incremental project development, and asset design.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Pair programmed with students, playtested project submissions, evaluated code on the basis of correctness, efficiency, and readability, and provided personalized verbal and written constructive feedback.</li>
                <IoMdFlower className={bulletClass}/><li className={itemClass}>Completed 70+ JavaScript programming projects and participated in code reviews with management and fellow instructors to ensure content mastery and high code quality.</li>
              </ul>
            </JobDescription>
          </ul>}
      </section>
    </>
  )
}

export default ExperiencePage