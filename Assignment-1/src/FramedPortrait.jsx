/** @format */

import React from "react";
import PropTypes from "prop-types";

/**
 * A component that displays a square image with a layered frame effect.
 * Allows image to overflow beyond the framing box.
 */
const FramedPortrait = ({ imageUrl, altText = "Portrait", className = "" }) => {
  return (
    <div
      className={`relative w-full max-w-xs ${className}`}
      style={{ aspectRatio: "1 / 1" }}
    >
      {/* Green background */}
      <div className="absolute top-4 right-4 w-[85%] h-[85%] bg-green-500 rounded-2xl z-0" />

      {/* Black frame */}
      <div className="absolute bottom-4 left-4 w-[85%] h-[85%] border-2 border-black rounded-2xl z-10" />

      <img
        src={imageUrl}
        alt={altText}
        className="relative z-20 w-full object-contain"
        style={{
          transform: "translateY(-10%)", // Head pops out
        }}
      />
    </div>
  );
};

FramedPortrait.propTypes = {
  imageUrl: PropTypes.string.isRequired,
  altText: PropTypes.string,
  className: PropTypes.string,
};

export default FramedPortrait;
