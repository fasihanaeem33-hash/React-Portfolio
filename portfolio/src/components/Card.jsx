const Card = ({ image, title, description }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300">

      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-52 object-cover"
        />
      )}

      <div className="p-5">
        <h2 className="text-2xl font-bold text-slate-800">
          {title}
        </h2>

        {description && (
          <p className="text-gray-600 mt-3">
            {description}
          </p>
        )}
      </div>

    </div>
  );
};

export default Card;