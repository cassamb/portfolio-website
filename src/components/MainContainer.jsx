const MainContainer = ({children, bgColor = "bg-white"}) => {
  return (
    <main className={`flex flex-col justify-between w-8/9 h-8/9 max-h-full p-12 rounded-4xl ${bgColor}`}>
      {children}
    </main>
  )
}

export default MainContainer