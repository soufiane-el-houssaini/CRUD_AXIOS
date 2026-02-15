import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/users")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure to delete?")) {
      axios.delete(`http://localhost:3001/users/${id}`)
        .then(() => {
          alert("User deleted!");
          setData(data.filter(u => u.id !== id));
        });
    }
  };

  return (
    <div>
      <h1>Home Page</h1>
      <Link to="/create">Create</Link>

      {data.map(d => (
        <ul key={d.id}>
          <li>ID: {d.id}</li>
          <li>Name: {d.name}</li>
          <li>Username: {d.username}</li>
          <li>Email: {d.email}</li>
          <li>
            <Link to={`/read/${d.id}`}>Read</Link>{" | "}
            <Link to={`/update/${d.id}`}>Update</Link>{" | "}
            <button onClick={() => handleDelete(d.id)}>Delete</button>
          </li>
        </ul>
      ))}
    </div>
  );
};

export default Home;
