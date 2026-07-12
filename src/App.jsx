import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import WorkerHistoryPage from './pages/WorkerHistoryPage';
import RobotPage from './pages/RobotPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="worker-history" element={<WorkerHistoryPage />} />
        <Route path="robot" element={<RobotPage />} />
      </Route>
    </Routes>
  );
}

export default App;