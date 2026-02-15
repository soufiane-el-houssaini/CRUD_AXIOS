import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import "./Read.css";

const Read = () => {
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:3001/users/${id}`)
      .then(res => setData(res.data))
      // .catch(err => console.log(err));
  }, [id]);

  return (
    <div>
      <h2>Read User</h2>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Username:</strong> {data.username}</p>
      <p><strong>Email:</strong> {data.email}</p>

      <Link to={`/update/${id}`}>Update</Link>{" | "}
      <Link to="/">Back</Link>
    </div>
  );
};

export default Read;
