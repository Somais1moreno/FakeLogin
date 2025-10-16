import { useState } from "react";
import "./App.css";
import FormLogin from "./assets/components/LoginForm";
import ProfilePage from "./assets/components/ProfilePage";
import {
  useNavigate,
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);

  const login = (email) => {
    setUser(email);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="bg-slate-300 relative h-screen">
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <Navigate to="/perfil" replace />
              ) : (
                <FormLogin onLogin={login} />
              )
            }
          />
          <Route
            path="/perfil"
            element={
              user ? (
                <ProfilePage username={user} onLogout={logout} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
