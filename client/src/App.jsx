import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ProposalPage from "./pages/ProposalPage";
import ProposalHistory from "./pages/ProposalHistory";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import ImpactDashboard from "./pages/ImpactDashboard";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/dashboard" element={<ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />
          <Route path="/" element={<Login />} />
          <Route path="/generate" element={<ProtectedRoute><ProposalPage /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><ProposalHistory /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/impact" element={<ImpactDashboard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;