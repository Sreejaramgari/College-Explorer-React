import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Colleges from "../pages/Colleges";
import CollegeDetails from "../pages/CollegeDetails";
import AddCollege from "../pages/AddCollege";
import EditCollege from "../pages/EditCollege";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import ProtectedRoute from "./ProtectedRoute";
import Favorites from "../pages/Favorites";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/colleges"
        element={<Colleges />}
      />

      <Route
        path="/colleges/:id"
        element={<CollegeDetails />}
      />

      <Route
  path="/add-college"
  element={<ProtectedRoute><AddCollege /></ProtectedRoute>}
/>

      <Route
  path="/edit-college/:id"
  element={<ProtectedRoute><EditCollege /></ProtectedRoute>}
/>
<Route 
  path="/register" 
  element={<Register />} 
/>

<Route 
path="/login" 
element={<Login />} 
/>

<Route 
path="/logout" 
element={<Logout />} 
/>

<Route 
path="/favorites" 
element={<Favorites />} 
/>

    </Routes>
    
  );
}

export default AppRoutes;