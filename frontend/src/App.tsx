import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import { MainLayout } from "./appLayout/MainLayout";
import { AuthLayout } from "./appLayout/AuthLayout";
import  Login  from "./pages/Login/Login";
import  Register  from "./pages/Register/Register";
import Job from "./pages/Jobs/Job";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Job />} />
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
