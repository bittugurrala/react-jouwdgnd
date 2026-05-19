import React from "react";
import "./style.css";
import Profile from "./components/Profile"
import AuthProvider from "./context/AuthProvider"

export default function App() {
  return (
    <AuthProvider>
      <Profile/>
    </AuthProvider>
  );
}
