const Button = ({ text }) => {
  return (
    <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-full font-semibold transition duration-300 shadow-lg">
      {text}
    </button>
  );
};

export default Button;