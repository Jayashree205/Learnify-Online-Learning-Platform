// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setAuthToken } from "./api";

const tokenData = localStorage.getItem("learnify_token");
if (tokenData) setAuthToken(tokenData);

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
