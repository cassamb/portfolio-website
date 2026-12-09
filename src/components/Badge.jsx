const Badge = ({icon, text, background = ""}) => {
  return (<li className={`flex gap-1 text-sm items-center ${background}`}>{icon} {text}</li>)
}

export default Badge