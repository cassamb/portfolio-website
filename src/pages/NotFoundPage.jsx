import { NavLink } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa"

const NotFoundPage = () => {
  return (
    <section className="flex flex-col self-center justify-around items-center w-full h-full animate-fadeIn">
      <div>
        <img className="w-80 h-auto" src="src\assets\images\404-error.png" alt="404 error illustration" />
        <small className="text-xs text-about"> Icons made by <a className="font-medium" href="https://www.flaticon.com/authors/vectorsmarket15" target="_blank" title="vectorsmarket15"> vectorsmarket15 </a> from <a className="font-medium" href="https://www.flaticon.com/" target="_blank" title="Flaticon">www.flaticon.com</a></small>
      </div>
      <p>Sorry, it seems the page you were looking for couldn't be found.</p>
      <NavLink id="home-link" to={"/"} className={"flex gap-x-2 items-center h-12 px-7 rounded-3xl text-sm font-medium text-white bg-home cursor-pointer"}><FaArrowLeft/>Back to Home</NavLink>
    </section>
  )
}

export default NotFoundPage