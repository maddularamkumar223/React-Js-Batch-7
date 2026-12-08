import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordHiding = () => {
  const [hide, setHide] = useState(false);
  return (
    <div>
      <label htmlFor="">Password</label>
      <input type={hide ? "text" : "password"} />
      <button onClick={() => setHide(!hide)}>
        {hide ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
};

export default PasswordHiding;
