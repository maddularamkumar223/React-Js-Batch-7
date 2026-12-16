import { useState } from "react";

const NewForm = () => {
  let [details, setDetails] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    skills: [],
  });

  let handleChange = (e) => {
    // console.log(e);
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  let handleCheckBox = (e) => {
    // console.log(e);
    let { value, checked } = e.target;
    if (checked) {
      setDetails({ ...details, skills: [...details.skills, value] });
    } else {
      let filterSills = details.skills.filter((skill) => skill != value);
      setDetails({ ...details, skills: filterSills });
    }
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(details);
  };
  return (
    <form onSubmit={handleSubmit}>
      <aside>
        <label htmlFor="">Name</label>
        <input
          type="text"
          value={details.name}
          onChange={handleChange}
          name="name"
        />
      </aside>
      <aside>
        <label htmlFor="">Email</label>
        <input
          type="text"
          value={details.email}
          onChange={handleChange}
          name="email"
        />
      </aside>
      <aside>
        <label htmlFor="">Password</label>
        <input
          type="text"
          value={details.password}
          onChange={handleChange}
          name="password"
        />
      </aside>
      <aside value={details.gender} onChange={handleChange}>
        <label htmlFor="">Gender</label>
        <input type="radio" name="gender" id="" value="Male" />
        <span>Male</span>
        <input type="radio" name="gender" id="" value="Female" />
        <span>Female</span>
        <input type="radio" name="gender" id="" value="Others" />
        <span>Others</span>
      </aside>

      <aside>
        <label htmlFor="">Skills</label>
        <input type="checkbox" value="HTML" onChange={handleCheckBox} />
        <span>HTML</span>
        <input type="checkbox" value="CSS" onChange={handleCheckBox} />
        <span>CSS</span>
        <input type="checkbox" value="JS" onChange={handleCheckBox} />
        <span>JS</span>
        <input type="checkbox" value="REACT JS" onChange={handleCheckBox} />
        <span>React Js</span>
      </aside>
      <aside>
        <button>Submit</button>
      </aside>
    </form>
  );
};

export default NewForm;
