import React from "react";
import useFetch from "./hooks/useFetch";

const AllUsers = () => {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users",
  );
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p> {error} </p>;
  }
  return (
    <div>
      <h1>All Users</h1>

      {data.map((user) => {
        return (
          <div key={user.id}>
            <h2> {user.name} </h2>
          </div>
        );
      })}
    </div>
  );
};

export default AllUsers;
