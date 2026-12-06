import { Routes, Route, Navigate } from 'react-router-dom';
import Entry from './pages/Entry';
import Dashboard from './pages/Dashboard';
import SavedPasswords from './components/SavedPasswords';
import PasswordForm from './components/PasswordForm';
import VerifyMaster from './components/VerifyMaster';
const Protected = ({ children }) => sessionStorage.getItem('token') ? children : <Navigate to="/" replace />;
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Entry />} />
      <Route path="/dashboard" element={<Protected><Dashboard /></Protected>}>
        <Route index element={<SavedPasswords />} />
        <Route path="add" element={<PasswordForm />} />
        <Route path="verify" element={<VerifyMaster />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
