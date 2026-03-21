import React, { useEffect, useState } from "react";

const TEXTS = ["ACP Signboard", "Glow Signboard", "Shop Signboard"];

const AnimatedHeading = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (charIndex < TEXTS[textIndex].length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + TEXTS[textIndex][charIndex]);
        setCharIndex(prev => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    } else {
      // wait then switch text
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setCurrentText("");
        setTextIndex(prev => (prev + 1) % TEXTS.length);
      }, 1000);

      return () => clearTimeout(timeout);
    }
  }, [charIndex, textIndex]);

  return <h1>{currentText}|</h1>;
};

export default AnimatedHeading;