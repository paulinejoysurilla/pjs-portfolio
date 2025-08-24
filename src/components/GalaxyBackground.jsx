import { useEffect, useState } from "react";

export const GalaxyBackground = () => {
  const [clouds, setClouds] = useState([]);

  useEffect(() => {
    generateClouds();
    window.addEventListener("resize", generateClouds);
    return () => window.removeEventListener("resize", generateClouds);
  }, []);

  const generateClouds = () => {
    const cloudCount = 8;
    const pastelColors = [
      "rgba(255, 105, 180, 0.6)",   // hot pink
      "rgba(100, 149, 237, 0.5)",   // cornflower blue
      "rgba(186, 85, 211, 0.5)",    // medium orchid
      "rgba(255, 165, 0, 0.5)",     // orange
      "rgba(144, 238, 144, 0.5)",   // light green
    ];


    const newClouds = [];

    for (let i = 0; i < cloudCount; i++) {
      newClouds.push({
        id: i,
        color: pastelColors[Math.floor(Math.random() * pastelColors.length)],
        size: 200 + Math.random() * 300,
        x: Math.random() * 100,
        y: Math.random() * 100,
        blur: 60 + Math.random() * 60,
        opacity: 0.4 + Math.random() * 0.2, // was 0.2~0.3, now stronger
      });

    }

    setClouds(newClouds);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {clouds.map((cloud) => (
        <div
          key={cloud.id}
          className="nebula-cloud"
          style={{
            position: "absolute",
            top: `${cloud.y}%`,
            left: `${cloud.x}%`,
            width: `${cloud.size}px`,
            height: `${cloud.size}px`,
            backgroundColor: cloud.color,
            borderRadius: "50%",
            filter: `blur(${cloud.blur}px)`,
            opacity: cloud.opacity,
            transform: "translate(-50%, -50%)",
            mixBlendMode: "overlay",
          }}
        />
      ))}
    </div>
  );
};
