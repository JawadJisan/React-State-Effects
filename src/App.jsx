import React, { useEffect, useState } from "react";
import FetchUsers from "./components/FetchUsers";
import Conditions from "./components/Conditions";
import Forms from "./components/Forms";
import LiftingStateUp from "./components/LiftingStateUp";
import ShoppingApp from "./components/ProductCard";

const App = () => {
  const [count, setCount] = useState(0);

  /* 
  useEffect -> perform side effects
  - fetching data from an APIs
  - setting up timers
  - Direcet DOM manipulations
  - subscribring to events
  */

  // console.log("Clg First");

  // useEffect(() => {
  //   // Side effects codes
  //   console.log("This is from use effect");

  //   // Optional cleanup function
  //   return () => {
  //     console.log("Cleanup runs before next effects or unmount");
  //   };
  // }, []);

  useEffect(() => {
    console.log("Runs after every render");
  });

  useEffect(() => {
    console.log("Runs only once when component mounts");
  }, []);

  useEffect(() => {
    console.log(`Count changes to: ${count}`);
  }, [count]);

  return (
    <div>
      <h1>Starting with useEffects</h1>
      <button onClick={() => setCount(count + 1)}>Count</button>

      <FetchUsers />
      <Conditions user={false} />
      <Forms />
      <LiftingStateUp />

      {/* Project */}
      <ShoppingApp />
    </div>
  );
};

export default App;
