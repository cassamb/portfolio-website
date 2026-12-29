import { NavLink } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa"

const NotFoundPage = () => {
  return (
    <section className="flex flex-col w-full h-full justify-center items-center gap-y-6 text-center">
      <div className="flex flex-col items-center gap-y-1.5">
        <img className="w-7/10 h-auto" src="src\assets\images\404-error.png" alt="404 error illustration" />
        <small className="text-[10px] text-about"> Icons made by <a className="font-medium" href="https://www.flaticon.com/authors/vectorsmarket15" target="_blank" title="vectorsmarket15"> vectorsmarket15 </a> from <a className="font-medium" href="https://www.flaticon.com/" target="_blank" title="Flaticon">www.flaticon.com</a></small>
      </div>
      <p className="text-sm font-medium md:text-base">Sorry, it seems the page you were looking for couldn't be found.</p>
      <NavLink id="home-link" to={"/"} className={"flex gap-x-1.75 items-center py-3 px-4 rounded-3xl text-xs font-medium text-white bg-home md:gap-x-2 md:px-5 md:text-sm"}><FaArrowLeft/>Back to Home</NavLink>
    </section>
  )
}

export default NotFoundPage