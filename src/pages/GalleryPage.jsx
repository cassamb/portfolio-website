import { NavLink } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa"
import ArtPiece from "../components/ArtPiece"

const GalleryPage = () => {
    const galleryCol1 = [
        { id: 1, title: "lonely paper", year: 2022, path: "src/assets/art/lonely-paper.JPG", category: "charcoal", adjustments: "scale-125" },
        { id: 2, title: "eagle portrait", year: 2018, path: "src/assets/art/eagle.jpg", category: "reverse drawing", adjustments: "" },
        { id: 3, title: "abstract piano", year: 2022, path: "src/assets/art/abstract-piano.jpg", category: "color sketch", adjustments: "" },
    ]

    const galleryCol2 = [
        { id: 1, title: "shaded landscape", year: 2017, path: "src/assets/art/shaded-landscape.jpg", category: "ink drawing", adjustments: "scale-130 -translate-x-1 -translate-y-1" },
        { id: 2, title: "falling flowers", year: 2018, path: "src/assets/art/flowers.jpg", category: "sketch", adjustments: "" },
        { id: 3, title: "still life", year: 2022, path: "src/assets/art/still-life.JPG", category: "still life drawing", adjustments: "scale-120 translate-x-1" },
        { id: 4, title: "shiny mega rayquaza", year: 2022, path: "src/assets/art/mega-rayquaza.jpg", category: "color sketch", adjustments: "" },
    ]

    const galleryCol3 = [
        { id: 1, title: "butterfly tunnel", year: 2022, path: "src/assets/art/butterfly.JPG", category: "charcoal", adjustments: "scale-132 -translate-x-3.5 translate-y-2" },
        { id: 2, title: "spring foliage", year: 2018, path: "src/assets/art/foliage.jpg", category: "still life drawing", adjustments: "" },
        { id: 3, title: "feast", year: 2018, path: "src/assets/art/feast.jpg", category: "still life drawing", adjustments: "" },
        { id: 4, title: "lotus", year: 2022, path: "src/assets/art/lotus.jpg", category: "sketch", adjustments: "scale-110 translate-x-3" },
    ]

    const galleryCol4 = [
        { id: 1, title: "swirly cloud", year: 2018, path: "src/assets/art/cloud.jpg", category: "print", adjustments: "" },
        { id: 2, title: "spiral", year: 2017, path: "src/assets/art/spiral.jpg", category: "ink drawing", adjustments: "" },
        { id: 3, title: "lights", year: 2022, path: "src/assets/art/lights.jpg", category: "still life drawing", adjustments: "" },
    ]
        
  return (
    <>
        <section className="flex flex-col justify-between h-full animate-fadeIn">
            <header className="flex font-semibold items-center text-white">
                <NavLink id="main-site-link" to="/interests" className={"absolute flex gap-x-2 justify-center items-center text-interests bg-white w-60 py-4 rounded-4xl"}><FaArrowLeft/> Back to Main Website</NavLink>
                <h1 className="mx-auto text-4xl">ART GALLERY</h1>
            </header>

            <div id="gallery" className='grid grid-cols-4 h-5/6 pt-2 text-white bg-interests overflow-y-auto'>
                <div className="flex flex-col gap-y-10">
                    {galleryCol1.map((piece) => <ArtPiece title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className="flex flex-col gap-y-10">
                    {galleryCol2.map((piece) => <ArtPiece title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className="flex flex-col gap-y-10">
                    {galleryCol3.map((piece) => <ArtPiece title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className="flex flex-col gap-y-10">
                    {galleryCol4.map((piece) => <ArtPiece title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
            </div>
        </section>
    </>
  )
}

export default GalleryPage