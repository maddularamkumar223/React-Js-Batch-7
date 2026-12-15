import React, { useState } from "react";

const Form = () => {
  let [email, setEmail] = useState("ram@gmail.com");
  let [password, setPassword] = useState("");

  let handleEmail = (e) => {
    // console.log(e);
    setEmail(e.target.value);
  };
  let handlePassword = (e) => {
    // console.log(e);
    setPassword(e.target.value);
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    console.log(password);
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <aside>
          <label htmlFor="">Email</label>
          <input type="text" value={email} onChange={handleEmail} />
        </aside>
        <aside>
          <label htmlFor="">Password</label>
          <input type="text" value={password} onChange={handlePassword} />
        </aside>
        <aside>
          <button>Submit</button>
        </aside>
      </form>
    </div>
  );
};

export default Form;
