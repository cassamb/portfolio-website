const ArtPiece = ({title, year, path, adjustments}) => {
  return (
    <div className="flex flex-col gap-y-1 animate-fadeIn transition-all duration-200 hover:-translate-y-2">
        <div className="w-70 h-auto rounded-2xl overflow-hidden">
            <img className={`w-full h-full object-cover ${adjustments}`} src={path} alt={title} loading="lazy"/>
        </div>
        <h4 className="capitalize font-bold italic">{title}, <span className="font-normal">{year}</span></h4>
    </div>
  )
}

export default ArtPiece