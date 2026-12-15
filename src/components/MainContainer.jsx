const MainContainer = ({children, bgColor = "bg-white"}) => {
  return (
    <main className={`flex flex-col justify-between w-8/9 h-9/10 max-h-full my-auto p-12 rounded-4xl ${bgColor}`}>
        {children}
    </main>
  )
}

export default MainContainer