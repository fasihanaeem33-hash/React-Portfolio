const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-black text-white py-8"
    >
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-3xl font-bold text-cyan-400">
          My Portfolio
        </h2>

        <p className="mt-4 text-gray-400">
          Thank you for visiting my portfolio.
        </p>

        <div className="flex justify-center gap-8 mt-6">
          <a href="#" className="hover:text-cyan-400">
            GitHub
          </a>

          <a href="#" className="hover:text-cyan-400">
            LinkedIn
          </a>

          <a href="#" className="hover:text-cyan-400">
            Email
          </a>
        </div>

        <p className="mt-8 text-gray-500 text-sm">
          © 2026 Fasiha Naeem. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;