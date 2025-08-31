import React from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import { RouterProvider } from "react-router-dom";
import router from "./Routes";

const App = () => {
	return <RouterProvider router={router} />;
};

export default App;
