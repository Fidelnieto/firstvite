import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import {} from "./main.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App name={"Fidel Nieto"} username={"fidelnieto25"} />
    <App name={"Jorgelis Lebolo"} username={"jorgeli"} />
  </StrictMode>
);
