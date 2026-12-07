import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const text = "Hello, Masha";

const elem = (
  <div>
    <h2>Text: {text}</h2>
    <input type="text"></input>
    <button>Send</button>
  </div>
);

// const elem = React.createElement(
//   "h2",
//   { className: "greating" },
//   "Hello world",
// );

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(elem);
