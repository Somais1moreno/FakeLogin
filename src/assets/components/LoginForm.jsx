import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FormLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Por favor, preencha o email e a senha.");
      return;
    }
    setError("");
    onLogin(email);
    navigate(`/perfil`);
  };

  return (
    <div
      className="bg-slate-50 w-1/2 max-w-lg p-10
    rounded-lg shadow-2xl
    absolute top-1/2 left-1/2 
    -translate-x-1/2 -translate-y-1/2
    flex-col items-center
    text-center"
    >
      <span className="text-center font-bold text-3xl text-slate-700 block mb-6">
        LOGIN
      </span>
      {error && (
        <p className="mb-4 p-3 bg-red-200 border border-red-400 text-red-700 rounded">
          {error}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        className="text-slate-600 flex flex-col items-center gap-3 p-3 mt-6 font-bold"
      >
        <label className="self-start">E-mail</label>
        <input
          className="w-full text-center  focus:border-indigo-50 outline-none border rounded-lg p-1"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="self-start mt-2">Senha</label>
        <input
          className="w-full text-center  focus:border-indigo-50 outline-none border rounded-lg p-1"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full p-3 rounded-xl mt-3 bg-slate-600 text-white hover:bg-slate-400"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

export default FormLogin;
