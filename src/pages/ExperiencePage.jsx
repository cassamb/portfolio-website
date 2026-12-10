import { IoMdFlower } from "react-icons/io"
import { useState } from "react"
import JobDescription from "../components/JobDescription";

const ExperiencePage = () => {
  const [activeTab, setActiveTab] = useState("srcg");
  const baseLinkClass = "cursor-pointer h-12 text-left font-semibold border-r-4 transition-all duration-250";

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
    <section className="flex flex-col justify-between h-full animate-fadeIn">
      <h1 className="font-semibold text-3xl text-white text-center w-80 py-2 rounded-4xl bg-experience">EXPERIENCE</h1>

      <div className="flex gap-x-10 h-5/6 overflow-y-auto">
        <nav className="flex flex-col w-1/10 text-sm border-r border-accent">
          <button id="srcg" onClick={updateActiveTab} className={`${baseLinkClass} border-experience`}>SRCG</button>
          <button id="code-ninjas" onClick={updateActiveTab} className={`${baseLinkClass} border-white hover:border-experience`}>Code Ninjas</button>
        </nav>

        {activeTab == "srcg" &&
          <section className="flex flex-col w-4/5 gap-y-8 animate-fadeIn">
            <JobDescription role={"Full-Stack Software Engineer"} company={"Sentinel Risk Compliance Group"} website={"https://sentinelriskcg.com/"} duration={"MAY 2026 - JULY 2026"}>
              <li className="flex items-center gap-2"><IoMdFlower className="text-experience"/>Designed and implemented a decoupled frontend-backend software architecture for the RiskNavigator™ compliance application.</li>
              <li className="flex gap-2"><IoMdFlower className="text-experience mt-2 text-lg"/>Implemented the final prototype as a functional, client-facing dashboard for asset-level risk assessment as well as SOC2 and HIPAA compliance scoring.</li>
              <li className="flex gap-2"><IoMdFlower className="text-experience mt-2"/>Refactored existing codebase to build the REST API responsible for facilitating communication with the proprietary SentinelRiskIQ™ engine.</li>
            </JobDescription>
            <JobDescription role={"Beta Tester"} company={"Sentinel Risk Compliance Group"} website={"https://sentinelriskcg.com/"} duration={"APRIL 2026 - MAY 2026"}>
              <li className="flex items-center gap-2"><IoMdFlower className="text-experience"/>Tested three iterations of the SentinelRiskIQ™ engine and RiskNavigator™ compliance dashboard prototypes.</li>
              <li className="flex items-center gap-2"><IoMdFlower className="text-experience"/>Monitored prototypes' behavior across devices, debugged source code, validated business logic, and provided additional UX feedback.</li>
            </JobDescription>
          </section>}

        {activeTab == "code-ninjas" &&
          <section className="flex flex-col w-4/5 gap-y-8 animate-fadeIn">
            <JobDescription role={"Lead Instructor (Sensei)"} company={"Code Ninjas"} website={"https://www.codeninjas.com/fl-fort-lauderdale"} duration={"MAY 2022 - DECEMBER 2022"}>
              <li className="flex gap-2"><IoMdFlower className="text-experience text-3xl mt-0.5"/>Collaborated with upper management to monitor student progress, oversee the duties of subordinates, curate weekly lesson plans for seasonal coding workshops, design infographics and presentations for special event promotions.</li>
              <li className="flex gap-2"><IoMdFlower className="text-experience text-xl mt-1.5"/>Generated additional documentation and alternative JavaScript code to supplement high complexity projects with instructions lacking depth and/or clarity.</li>
            </JobDescription>
            <JobDescription role={"Game Programming Instructor (Sensei)"} company={"Code Ninjas"} website={"https://www.codeninjas.com/fl-fort-lauderdale"} duration={"JANUARY 2021 - DECEMBER 2022"}>
              <li className="flex gap-2"><IoMdFlower className="text-experience text-3xl mt-0.5"/>Taught students (ages 5 - 14) enrolled in the JR program, CREATE program, and seasonal camps/workshops core programming concepts, scripting, game physics, 3D modeling, incremental project development, and asset design.</li>
              <li className="flex gap-2"><IoMdFlower className="text-experience text-2xl mt-1"/>Pair programmed with students daily, playtested project submissions, evaluated code on the basis of correctness, efficiency, and readability, and provided personalized verbal and written constructive feedback.</li>
              <li className="flex items-center gap-2"><IoMdFlower className="text-experience"/>Performed daily code reviews with fellow instructors to master content and identify learning gaps within the base curriculum.</li>
            </JobDescription>
          </section>}
      </div>
    </section>
  )
}

export default ExperiencePage