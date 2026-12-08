// import React, { useState } from "react";

// const Login = () => {
//   let [login, setLogin] = useState(false);
//   return (
//     <div>
//       <button onClick={() => setLogin(!login)}>
//         {login ? "Logout" : "Login"}
//       </button>

//       {/* {login && <h1>Welcome User 🤗</h1>}
//       {login === false && <h1>Login Please😊</h1>} */}

//       <h1>{login ? "Welcome User 🤗" : "Login Please😊"}</h1>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";

const Login = () => {
  let [login, setLogin] = useState(false);

  if (login) {
    return (
      <>
        <button onClick={() => setLogin(false)}>Logout</button>
        <h1>Welcome User 🤗</h1>
      </>
    );
  } else {
    return (
      <>
        <button onClick={() => setLogin(true)}>login</button>
        <h1>Login Please 😊</h1>
      </>
    );
  }
};

export default Login;
