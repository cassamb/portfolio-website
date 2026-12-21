const ArtPiece = ({title, year, path, adjustments}) => {
  return (
    <div className="flex flex-col w-fit max-w-30 gap-y-1 animate-fadeIn transition-all duration-200 hover:-translate-y-2 sm:max-w-50 md:max-w-65 lg:max-w-45 xl:max-w-60">
      <div className="w-27 h-auto rounded-xl overflow-hidden sm:w-50 md:w-65 md:rounded-2xl lg:w-45 xl:w-60 2xl:w-70">
        <img className={`w-full h-full object-cover ${adjustments}`} src={path} alt={title} loading="lazy"/>
      </div>
      <h4 className="text-xs capitalize font-bold italic md:text-sm xl:text-base">{title}, <span className="font-normal">{year}</span></h4>
    </div>
  )
}

export default ArtPiece