import React, { useState } from "react";
import useLocalStorage from "./CustomeHoon";

const Theme = () => {
  const [storedValue, setStoredValue] = useLocalStorage("theme", "light");

  return (
    <div>
      <h1>Theme Controller</h1>
      <button
        onClick={() =>
          setStoredValue(storedValue === "light" ? "dark" : "light")
        }
      >
        Theme: {storedValue}{" "}
      </button>
    </div>
  );
};

export default Theme;
