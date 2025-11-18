import { useEffect, useState } from "react";

export const ResponsiveDebug = () => {
  const [screenSize, setScreenSize] = useState("");

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth;
      if (width < 640) setScreenSize("xs");
      else if (width < 768) setScreenSize("sm");
      else if (width < 1024) setScreenSize("md");
      else if (width < 1280) setScreenSize("lg");
      else if (width < 1536) setScreenSize("xl");
      else setScreenSize("2xl");
    };

    updateScreenSize();
    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  // Only show in development
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-black/80 text-white px-3 py-1 rounded-md text-sm font-mono">
      {screenSize} ({window.innerWidth}px)
    </div>
  );
};