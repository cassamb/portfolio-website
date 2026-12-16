const HomePage = () => {
  return (
    <section className="flex flex-col w-full max-w-sm h-full mx-auto justify-center items-center animate-fadeIn md:max-w-md md:justify-evenly lg:flex-row lg:max-w-none lg:justify-evenly lg:my-auto">
      <div className="w-55 h-55 rounded-full overflow-hidden border-8 border-home lg:w-70 lg:h-70 xl:w-80 xl:h-80">
        <img className="w-full h-full object-cover" src="src\assets\images\profile-image.JPG" alt="Profile Image" />
      </div>
      <div className="flex flex-col gap-y-6 pt-8 text-center lg:w-1/2 lg:gap-y-2 lg:pt-0 lg:text-left">
        <h1 className="text-xl font-semibold md:text-2xl lg:text-3xl xl:text-4xl">Hello, my name is Cassidy.</h1>
        <p className="text-sm sm:text-base xl:text-lg">I am an enthusiastic and versatile Software Engineer based in Miami that builds web applications, 2D and 3D games, and general software. <span className="hidden md:inline">I put my heart into all of my projects (including this website) so I hope you enjoy your visit. Thank you so much for stopping by!</span></p>
      </div>
    </section>
  )
}

export default HomePage