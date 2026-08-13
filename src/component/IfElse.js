// App.js

import React from "react";

export default function IfElse() {

  const isLoggedIn = false;

  if (isLoggedIn) {
    return <h1>Welcome User</h1>;
  } else {
    return (
      <div>

        <h1>Login Page</h1>

        <input
          type="text"
          placeholder="Enter Username"
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <br />
        <br />

        <button>Login</button>

      </div>
    );
  }
}