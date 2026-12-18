import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./features/auth/login/Login";
import Signup from "./features/auth/signup/Signup";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
