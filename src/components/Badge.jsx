const Badge = ({icon, text, bgColor = "", textColor =""}) => {
  const baseBadgeClass = "flex gap-1.5 text-xs font-medium items-center md:text-sm";
  const customBadgeClass = `h-8 px-4 rounded-2xl ${textColor} ${bgColor}`;

  return (<li className={bgColor != "" ? `${baseBadgeClass} ${customBadgeClass}` : baseBadgeClass}>{icon} {text}</li>)
}

export default Badge