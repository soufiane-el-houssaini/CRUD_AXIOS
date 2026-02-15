import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Create.css";

const Create = () => {
  const [inputData, setInputData] = useState({
    name: "",
    username: "",
    email: ""
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3001/users", inputData)
      .then(() => {
        alert("User created!");
        navigate("/");
      })
      // .catch(err => console.log(err));
  };

  return (
    <div>
      <h1>Create Page</h1>
      <form onSubmit={handleSubmit}>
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

export default Create;
