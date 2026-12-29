const ArtPiece = ({title, year, path, adjustments}) => {
  return (
    <div className="flex flex-col animate-fadeIn transition-all duration-200 hover:-translate-y-2">
      <div className="w-full h-auto max-w-60 rounded-xl overflow-hidden sm:max-w-70 md:max-w-80 xl:max-w-80">
        <img className={`w-full h-full object-cover ${adjustments}`} src={path} alt={title} loading="lazy"/>
      </div>
      <h4 className="text-xs text-white capitalize font-bold italic md:text-sm xl:text-base">{title}, <span className="font-normal">{year}</span></h4>
    </div>
  )
}

export default ArtPiece