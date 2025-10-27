import React, { useState } from "react";
import {  createContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import { Navigate } from "react-router-dom";
import UserDetails from "./UserDetails";
interface AuthContextType {
  logedIn: boolean;
  setLogedIn: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AuthContext = createContext<AuthContextType>({
  logedIn: false,
  setLogedIn: () => {},
});

const App = () => {
const [logedIn, setLogedIn] = useState(false);

  return (

    <AuthContext.Provider value={{logedIn,setLogedIn}} >
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users/:id" element={<UserDetails />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
};

export default App;
