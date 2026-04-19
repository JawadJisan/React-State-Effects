import React, { useState } from "react";

const Forms = () => {
  const [name, setName] = useState("");

  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState("option1");
  const [textArea, setTextArea] = useState("");

  /* 
  Controlled Component -> Forms handled by React
  UnControlled Component -> Forms handled by DOM
  
  */

  console.log(text);
  console.log(checked);
  console.log(selected);
  console.log(textArea);
  return (
    <>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your Name"
      />
      <br />

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your Text"
      />

      <br />

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <br />

      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        name=""
        id=""
      >
        <option value="option1">Option 1</option>
        <option value="option2">Option 2</option>
        <option value="option3">Option 3</option>
      </select>
      <br />

      <textarea
        type="text"
        checked={textArea}
        onChange={(e) => setTextArea(e.target.value)}
      />
    </>
  );
};

export default Forms;
