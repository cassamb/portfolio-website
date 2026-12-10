const JobDescription = ({children, role, company, website, duration}) => {
  return (
    <div className="flex flex-col gap-y-2">
      <h2 className="font-bold text-xl">{role} @ <a href={website} target="_blank" className="text-experience">{company}</a></h2>
      <small className="text-home font-medium">{duration}</small>
      <ul className="list-none flex flex-col gap-y-2 leading-8">{children}</ul>
    </div>
  )
}

export default JobDescription