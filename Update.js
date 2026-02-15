import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./Update.css";

const Update = () => {
  const { id } = useParams();
  const [inputData, setInputData] = useState({
    name: "",
    username: "",
    email: ""
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/users/${id}`)
      .then(res => setInputData(res.data))
      .catch(err => console.log(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:3001/users/${id}`, inputData)
      .then(() => {
        alert("User updated successfully!");
        navigate("/");
      });
  };

  return (
    <div>
      <h1>Update Page</h1>
      <form onSubmit={handleUpdate}>                                                            
        <input
          type="text"
          placeholder="name"
          value={inputData.name}
          onChange={(e) => setInputData({ ...inputData, name: e.target.value })}
        /><br />
        <input
          type="text"
          placeholder="username"
          value={inputData.username}
          onChange={(e) => setInputData({ ...inputData, username: e.target.value })}
        /><br />
        <input
          type="email"
          placeholder="email"
          value={inputData.email}
          onChange={(e) => setInputData({ ...inputData, email: e.target.value })}
        /><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Update;
