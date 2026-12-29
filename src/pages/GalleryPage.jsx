import { NavLink } from "react-router-dom"
import { FaArrowLeft } from "react-icons/fa"
import ArtPiece from "../components/ArtPiece"

const GalleryPage = () => {
    const colClass = "flex flex-col gap-y-5 sm:gap-y-8 lg:gap-y-10 xl:gap-y-8 2xl:gap-y-10"
    
    const gallery = [
        { id: 1, title: "lonely paper", year: 2022, path: "src/assets/art/lonely-paper.JPG", category: "charcoal", adjustments: "scale-125" },
        { id: 2, title: "eagle portrait", year: 2018, path: "src/assets/art/eagle.jpg", category: "reverse drawing", adjustments: "" },
        { id: 3, title: "abstract piano", year: 2022, path: "src/assets/art/abstract-piano.jpg", category: "color sketch", adjustments: "" },
        { id: 4, title: "shaded landscape", year: 2017, path: "src/assets/art/shaded-landscape.jpg", category: "ink drawing", adjustments: "scale-130 -translate-x-1 -translate-y-1" },
        { id: 5, title: "spiral", year: 2017, path: "src/assets/art/spiral.jpg", category: "ink drawing", adjustments: "" },
        { id: 6, title: "lights", year: 2022, path: "src/assets/art/lights.jpg", category: "still life drawing", adjustments: "" },
        { id: 7, title: "shiny mega rayquaza", year: 2022, path: "src/assets/art/mega-rayquaza.jpg", category: "color sketch", adjustments: "" },
        { id: 8, title: "swirly cloud", year: 2018, path: "src/assets/art/cloud.jpg", category: "print", adjustments: "" },
        { id: 9, title: "spring foliage", year: 2018, path: "src/assets/art/foliage.jpg", category: "still life drawing", adjustments: "" },
        { id: 10, title: "feast", year: 2018, path: "src/assets/art/feast.jpg", category: "still life drawing", adjustments: "" },
        { id: 11, title: "lotus", year: 2022, path: "src/assets/art/lotus.jpg", category: "sketch", adjustments: "scale-110 translate-x-1 md:translate-x-3" },
        { id: 12, title: "butterfly tunnel", year: 2022, path: "src/assets/art/butterfly.JPG", category: "charcoal", adjustments: "scale-140 -translate-x-1 md:scale-135 md:-translate-x-3 md:translate-y-2" },
        { id: 13, title: "still life", year: 2022, path: "src/assets/art/still-life.JPG", category: "still life drawing", adjustments: "scale-120 translate-x-1" },
        { id: 14, title: "falling flowers", year: 2018, path: "src/assets/art/flowers.jpg", category: "sketch", adjustments: "" },
    ]
        
  return (
    <>
        {/* single & 2-col */}
        <section className='grid grid-cols-2 gap-6 mx-auto pt-2 text-white bg-interests overflow-y-auto sm:gap-10 md:hidden'>
            <div className={colClass}>
                {gallery.filter((piece) => piece.id % 4 == 0 || piece.id % 4 == 1).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
            <div className={colClass}>
                {gallery.filter((piece) => piece.id % 4 == 2 || piece.id % 4 == 3).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
        </section>

        {/* 3-col */}
        <section className='hidden grid-cols-3 gap-x-6 pt-2 text-white bg-interests overflow-y-auto md:grid lg:hidden'>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 3 == 0).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 3 == 1).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 3 == 2).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
        </section>

        {/* 4-col */}
        <section id="gallery" className='hidden grid-cols-4 gap-x-6 pt-2 pr-5 text-white bg-interests overflow-y-auto lg:grid'>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 4 == 0).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 4 == 1).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 4 == 2).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
            <div className={colClass}>
               {gallery.filter((piece) => piece.id % 4 == 3).map((piece) => <ArtPiece key={piece.id} title={piece.title} year={piece.year} path={piece.path} adjustments={piece.adjustments} />)}
            </div>
        </section>
        <NavLink id="main-site-link" to="/interests" className={"flex self-start items-center gap-x-1.5 py-2 px-4 mt-3 rounded-3xl font-semibold text-xs text-interests bg-white lg:text-sm"}><FaArrowLeft/>Back to Main Website</NavLink>
    </>
  )
}

export default GalleryPage