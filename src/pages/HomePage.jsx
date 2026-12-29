const HomePage = () => {
  return (
    <section className="flex flex-col w-full max-w-sm my-auto mx-auto items-center md:max-w-md md:justify-evenly lg:flex-row lg:max-w-none">
      <div className="w-55 h-55 rounded-full overflow-hidden border-8 border-home lg:w-70 lg:h-70 xl:w-80 xl:h-80">
        <img className="w-full h-full object-cover" src="src\assets\images\profile-image.JPG" alt="Profile Image" />
      </div>
      <div className="flex flex-col gap-y-6 pt-8 text-center lg:w-1/2 lg:gap-y-2 lg:pt-0 lg:text-left">
        <p className="text-xl font-semibold md:text-2xl lg:text-3xl xl:text-4xl">Hello, my name is Cassidy.</p>
        <p className="text-sm sm:text-base xl:text-lg">I am a passionate and versatile Software Engineer based in Miami, FL. I build front-end web applications, 2D and 3D games, and system software. <span className="hidden md:inline">Lots of love and care goes into my projects and this website is no exception!</span> Enjoy your visit and thank you so much for stopping by :)</p>
      </div>
    </section>
  )
}

export default HomePage