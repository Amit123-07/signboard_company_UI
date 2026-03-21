import React, { useEffect, useState } from "react";

const AnimatedHeading = () => {
  const texts = ["ACP Signboard", "Glow Signboard", "Shop Signboard"];

  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (charIndex < texts[textIndex].length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + texts[textIndex][charIndex]);
        setCharIndex(prev => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    } else {
      // wait then switch text
      setTimeout(() => {
        setCharIndex(0);
        setCurrentText("");
        setTextIndex(prev => (prev + 1) % texts.length);
      }, 1000);
    }
  }, [charIndex, textIndex]);

  return <h1>{currentText}|</h1>;
};

export default AnimatedHeading;