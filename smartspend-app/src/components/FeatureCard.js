import React from "react";

const FeatureCard = ({
  imageSrc,
  altText,
  title,
  description,
  onClick,
  className = "",
}) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && onClick) onClick();
  };

  return (
    <div
      className={`feature-card transition transform hover:-translate-y-1 hover:shadow-lg ${className}`}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyPress}
      style={{ cursor: "pointer" }}
    >
      {/* Card Image */}
      <div className="flex justify-center mb-3">
        <img src={imageSrc} alt={altText} className="w-20 h-20 object-contain" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold mb-2 text-gray-800 text-center">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-center text-sm">{description}</p>
    </div>
  );
};

export default FeatureCard;
