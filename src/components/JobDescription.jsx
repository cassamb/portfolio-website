const JobDescription = ({children, role, company, website, duration}) => {
  return (
    <div className="flex flex-col gap-y-2">
      <h2 className="font-bold lg:text-xl">{role} @ <a href={website} target="_blank" className="text-experience">{company}</a></h2>
      <small className="text-home text-xs font-medium">{duration}</small>
      {children}
    </div>
  )
}

export default JobDescription