import React, { useEffect, useState } from "react";

const FetchUsers = () => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //   useEffect(() => {
  //     const fetchUsers = async () => {
  //       try {
  //         const res = await fetch("https://jsonplaceholder.typicode.com/users");
  //         const data = await res.json();
  //         setUser(data);
  //       } catch (error) {
  //         console.log("Getting Errors");
  //       }
  //     };
  //     fetchUsers();
  //   }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.log("Getting Errors");
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  console.log("users:", user);

  if (loading) return <p>Loading....</p>;
  if (error) return <p>Error: {error} </p>;

  return (
    <div>
      {user.map((u) => (
        <li key={u.id}> {u.name} </li>
      ))}
    </div>
  );
};

export default FetchUsers;
