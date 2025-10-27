import React from "react";

const DarkModeToggle = ({ darkMode, onToggle }) => {
  // text must swap exactly between these two strings
  return (
    <button onClick={onToggle}>
      {darkMode ? "Toggle Light Mode" : "Toggle Dark Mode"}
    </button>
  );
};

export default DarkModeToggle;
