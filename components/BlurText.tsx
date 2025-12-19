"use client";

import React from "react";

interface BlurTextProps {
  text: string;
  blurAmount?: number;
  revealOnHover?: boolean;
  isRevealed?: boolean;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  blurAmount = 6,
  revealOnHover = true,
  isRevealed = false,
}) => {
  return (
    <span
      style={{
        filter: isRevealed ? "blur(0px)" : `blur(${blurAmount}px)`,
        transition: "filter 0.3s ease",
        cursor: revealOnHover ? "pointer" : "default",
      }}
      className={revealOnHover ? "blur-hover" : ""}
    >
      {text}
    </span>
  );
};

export default BlurText;
