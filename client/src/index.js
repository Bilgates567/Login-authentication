import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import 'bootstrap/dist/css/bootstrap.min.css';
import { GoogleOAuthProvider } from '@react-oauth/google';

//for google login
ReactDOM.render(
	<GoogleOAuthProvider clientId={"540602563656-tjk7n2ndpbnb3pegesmqv4059e4n93gs.apps.googleusercontent.com"}> 
    <App />
  </GoogleOAuthProvider>,
	document.getElementById("root")
);
