import React from "react";

const Conditions = ({ user }) => {
//   if (user) {
//     return <h1>Welcome Back</h1>;
//   } else {
//     return <h1>Please Log In First</h1>;
//   }




  return (
    <div>
      {user ? <h1>Welcome Bakc</h1> : <h1>Plese Login First</h1> }
    </div>
  );
};

export default Conditions;
