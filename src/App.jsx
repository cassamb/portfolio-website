import MainLayout from "./layouts/MainLayout";
import GalleryLayout from "./layouts/GalleryLayout";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ExperiencePage from "./pages/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import InterestsPage from "./pages/InterestsPage";
import GalleryPage from "./pages/GalleryPage";
import NotFoundPage from "./pages/NotFoundPage";
import { RouterProvider } from "react-router-dom"
import { createBrowserRouter } from "react-router-dom"

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout/>,
      children: [
        { index: true, element: <HomePage/>},
        { path: "/about", element: <AboutPage/>},
        { path: "/experience", element: <ExperiencePage/>},
        { path: "/projects", element: <ProjectsPage/>},
        { path: "/interests", element: <InterestsPage/>},
        { path: "*", element: <NotFoundPage/>},
      ],
    }, 
    {
      path: "/gallery",
      element: <GalleryLayout/>,
      children: [
        { path: "", element: <GalleryPage/> },
      ],
    }
  ]);

  return (<RouterProvider router={router}/>)
}

export default App
