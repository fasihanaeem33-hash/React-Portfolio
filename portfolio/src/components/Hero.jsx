import Button from "./Button";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-900 text-white flex flex-col md:flex-row items-center justify-center gap-12 px-8"
    >
      {/* Left Side */}
      <div className="max-w-xl">
        <h2 className="text-cyan-400 text-xl font-semibold">
          Hello, I'm
        </h2>

        <h1 className="text-5xl md:text-6xl font-bold mt-3">
          Fasiha Naeem
        </h1>

        <h3 className="text-3xl text-gray-300 mt-4">
          Frontend Developer
        </h3>

        <p className="mt-6 text-gray-400 leading-8">
          I create beautiful, responsive, and modern websites using
          React.js, JavaScript, and Tailwind CSS. I enjoy building
          clean user interfaces and learning new technologies.
        </p>

        <div className="mt-8">
          <Button text="View Projects" />
        </div>
      </div>

      {/* Right Side */}
      <div>
        <img
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500"
          alt="Profile"
          className="w-80 h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
        />
      </div>
    </section>
  );
};

export default Hero;