const Badge = ({icon, text, bgColor = "", textColor =""}) => {
  const baseBadgeClass = "flex gap-1.5 text-xs font-medium items-center md:text-sm";
  const customBadgeClass = `h-7 px-3 rounded-2xl md:h-8 md:px-4 ${textColor} ${bgColor}`;

  return (<li className={bgColor != "" ? `${baseBadgeClass} ${customBadgeClass}` : baseBadgeClass}>{icon} {text}</li>)
}

export default Badge