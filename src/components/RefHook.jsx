import React, { useRef } from "react";

const RefHook = () => {
  const inputRef = useRef(null);

  const getValue = () => {
    console.log(inputRef.current.value);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type Your Name"
      />
      <button onClick={getValue}>Get the Value</button>
    </div>
  );
};

export default RefHook;
