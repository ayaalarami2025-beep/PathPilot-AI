import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import CareerDiscovery from "./pages/CareerDiscovery";
import SkillGap from "./pages/SkillGap";
import LearningRoadmap from "./pages/LearningRoadmap";
import Assistant from "./pages/Assistant";
import CareerSimulation from "./pages/CareerSimulation";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";


export default function App() {

  return (
    <BrowserRouter>

      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        {/* Protected */}

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          }
        />


        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />


        <Route
          path="/career-discovery"
          element={
            <ProtectedRoute>
              <CareerDiscovery />
            </ProtectedRoute>
          }
        />


        <Route
          path="/skill-gap"
          element={
            <ProtectedRoute>
              <SkillGap />
            </ProtectedRoute>
          }
        />


        <Route
          path="/learning-roadmap"
          element={
            <ProtectedRoute>
              <LearningRoadmap />
            </ProtectedRoute>
          }
        />


        <Route
          path="/assistant"
          element={
            <ProtectedRoute>
              <Assistant />
            </ProtectedRoute>
          }
        />


        <Route
          path="/career-simulation"
          element={
            <ProtectedRoute>
              <CareerSimulation />
            </ProtectedRoute>
          }
        />


        {/* Not Found */}
        <Route 
          path="*" 
          element={<Navigate to="/" replace />} 
        />


      </Routes>

    </BrowserRouter>
  );
}