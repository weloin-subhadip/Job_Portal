import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import { MainLayout } from "./appLayout/MainLayout";
import { AuthLayout } from "./appLayout/AuthLayout";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Job from "./pages/Jobs/Job";
import JobDetails from "./pages/JobDetails/JobDetails";
import ApplyJob from "./pages/ApplyJob/ApplyJob";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Job />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/jobs/:id/apply" element={<ApplyJob />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
