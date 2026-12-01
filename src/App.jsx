
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import StudentPortal from "./StudentPortal";
import StaffPortal from "./StaffPortal";
import AdminPortal from "./AdminPortal";
import StudentManagement from "./StudentManagement";

function MainApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-portal" element={<StudentPortal />} />
        <Route path="/staff-portal" element={<StaffPortal />} />
        <Route path="/admin-portal" element={<AdminPortal />} />
        <Route path="/student-management" element={<StudentManagement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default MainApp;
