import React, { useState } from "react";

function CelciusInput({ celsius, onCelsiusChange }) {
  return (
    <>
      <label htmlFor=""> Celsius:</label>
      <input
        type="number"
        value={celsius}
        onChange={(e) => onCelsiusChange(e.target.value)}
      />
    </>
  );
}

function FahrenheitInput({ fahrenheit, onFahrenheitChange }) {
  return (
    <>
      <label htmlFor=""> Fahrenheit:</label>
      <input
        type="number"
        value={fahrenheit}
        onChange={(e) => onFahrenheitChange(e.target.value)}
      />
    </>
  );
}

/* 

C/5 = (F-32)/9

*/

const LiftingStateUp = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const handleCelciusChange = (value) => {
    setCelsius(value);

    if (value === "") {
      setFahrenheit("");
    } else {
      setFahrenheit(((value * 9) / 5 + 32).toFixed(1));
    }
  };
  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);

    if (value === "") {
      setCelsius("");
    } else {
      setCelsius(((value - 32) / 5 / 9).toFixed(1));
    }
  };

  return (
    <div>
      <CelciusInput celsius={celsius} onCelsiusChange={handleCelciusChange} />

      <br />
      <FahrenheitInput
        fahrenheit={fahrenheit}
        onFahrenheitChange={handleFahrenheitChange}
      />

      <h1>
        Celciuse: <strong> {celsius} </strong> to Fahrenheit:{" "}
        <strong> {fahrenheit} </strong>{" "}
      </h1>

      <h1>
        Fahrenheit: <strong> {fahrenheit} </strong> to Celciuse:{" "}
        <strong> {celsius} </strong>{" "}
      </h1>
    </div>
  );
};

export default LiftingStateUp;
