import LoginPage from '@pages/login-page/ui/LoginPage';
import { AuthProvider } from './providers/Auth';

import { BrowserRouter, Route, Routes } from "react-router-dom";
import {ProtectedRoute } from  '@features/authRouting/ProtectedRoute';
import ProfilePage from '@pages/profile-page/ui/ProfilePage';


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;