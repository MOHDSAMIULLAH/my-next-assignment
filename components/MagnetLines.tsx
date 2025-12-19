"use client";

import React, { useRef } from "react";

interface MagnetLinesProps {
  lines?: number;
}

const MagnetLines: React.FC<MagnetLinesProps> = ({ lines = 5 }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    const children = Array.from(container.children) as HTMLElement[];

    children.forEach((line, index) => {
      const strength = (index + 1) * 0.03;
      line.style.transform = `translate(${offsetX * strength}px, ${
        offsetY * strength
      }px)`;
    });
  };

  const reset = () => {
    const container = containerRef.current;
    if (!container) return;

    Array.from(container.children).forEach((line: any) => {
      line.style.transform = "translate(0, 0)";
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ width: "200px" }}
    >
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          style={{
            height: "2px",
            background: "#aaa",
            margin: "10px 0",
            transition: "transform 0.2s ease-out",
          }}
        />
      ))}
    </div>
  );
};

export default MagnetLines;
