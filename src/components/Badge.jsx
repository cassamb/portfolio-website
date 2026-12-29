const Badge = ({icon, text, bgColor = "", textColor = ""}) => {
  return (<li className={bgColor != "" ? `badge h-7 px-3 rounded-2xl md:h-8 md:px-4 ${textColor} ${bgColor}` : "badge"}>{icon} {text}</li>)
}

export default Badge