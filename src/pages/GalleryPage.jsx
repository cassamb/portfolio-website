import { NavLink } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa"
import ArtPiece from "../components/ArtPiece"

const GalleryPage = () => {
    const colClass = "flex flex-col gap-y-5 sm:gap-y-8 lg:gap-y-10 xl:gap-y-8 2xl:gap-y-10"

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
        { id: 1, title: "butterfly tunnel", year: 2022, path: "src/assets/art/butterfly.JPG", category: "charcoal", adjustments: "scale-140 -translate-x-1 md:scale-135 md:-translate-x-3 md:translate-y-2" },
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
        <section className="page-content">
            <header className="flex font-semibold items-center text-white">
                <NavLink id="main-site-link" to="/interests" className={"hidden absolute justify-center items-center p-2 gap-x-2 w-50 py-4 rounded-4xl text-sm text-interests bg-white lg:flex "}><FaArrowLeft/>Back to Main Website</NavLink>
                <h1 className="mx-auto text-2xl md:text-3xl xl:text-4xl">ART GALLERY</h1>
            </header>

            <div id="gallery" className='grid grid-cols-2 gap-6 mx-auto pt-2 text-white bg-interests overflow-y-auto sm:gap-10 lg:hidden'>
                <div className={colClass}>
                    {galleryCol1.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                    {galleryCol3.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className={colClass}>
                    {galleryCol2.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                    {galleryCol4.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
            </div>

            <div id="gallery" className='hidden h-5/6 grid-cols-4 gap-x-6 pt-2 pr-6 text-white bg-interests overflow-y-auto lg:grid'>
                <div className={colClass}>
                    {galleryCol1.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className={colClass}>
                    {galleryCol2.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className={colClass}>
                    {galleryCol3.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
                <div className={colClass}>
                    {galleryCol4.map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
                </div>
            </div>
            <NavLink id="main-site-link" to="/interests" className={"flex self-start gap-x-1.5 py-2 px-3 rounded-3xl items-center font-semibold text-xs text-interests bg-white lg:hidden"}><FaArrowLeft/>Back to Main Website</NavLink>
        </section>
    </>
  )
}

export default GalleryPage