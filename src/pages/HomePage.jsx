const HomePage = () => {
  return (
    <section className="flex justify-evenly items-center my-auto animate-fadeIn">
      <div className="w-80 h-80 rounded-full overflow-hidden border-8 border-home">
        <img className="w-full h-full object-cover" src="src\assets\images\profile-image.JPG" alt="Profile Image" />
      </div>
      <div className="flex flex-col gap-1.5 w-1/2">
        <h1 className="text-4xl font-semibold">Hello, my name is Cassidy.</h1>
        <p>I am an enthusiastic and versatile Software Engineer based in Miami that builds web applications, 2D and 3D games, and general software. I put my heart into all of my projects (including this website) so I hope you enjoy your visit. Thank you so much for stopping by!</p>
      </div>
    </section>
  )
}

export default HomePage