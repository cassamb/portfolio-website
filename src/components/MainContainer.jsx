const MainContainer = ({children, bgColor = "bg-white"}) => {
  return (
    <main className={`flex flex-col justify-between w-8/9 min-w-xs max-w-screen-2xl h-8/9 max-h-full p-10 rounded-4xl ${bgColor} md:p-12`}>
      {children}
    </main>
  )
}

export default MainContainer