
import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./features/auth/login/Login";
import Signup from "./features/auth/signup/Signup";
import Dashboard from "./dashboard/Dashboard";
import ReadingsPage from "./features/readings/pages/ReadingsPage";
import ProtectedRoute from "./components/common/ProtectedRoute";
import ReportsPage from "./features/reports/pages/ReportsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/readings" element={<ReadingsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
