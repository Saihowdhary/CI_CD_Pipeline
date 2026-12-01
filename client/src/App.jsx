import Signup from "./Signup";
import Login from "./Login";
import HomePage from "./HomePage";
import EmployeeDetails from "./EmployeeDetails";
import {BrowserRouter, Routes, Route} from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/EmployeeDetails" element={<EmployeeDetails />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/login" element={<Login />} />
    </Routes>
    </BrowserRouter>

  );
} 

export default App;