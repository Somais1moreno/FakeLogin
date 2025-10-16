const ProfilePage = ({ username, onLogout }) => {
  const profileName = username ? username.split(`@`)[0] : "Usuário";

  return (
    <div
      className=" bg-slate-50 w-1/2 max-w-lg p-10
    rounded-lg shadow-2xl
    absolute top-1/2 left-1/2 
    -translate-x-1/2 -translate-y-1/2
    flex-col items-center
    text-center"
    >
      <h1 className="text-3xl font-extrabold text-indigo-500 mb-4">
        Sucesso! Bem-vindo(a), {profileName}!
      </h1>
      <p className="text-xl text-gray-600 mb-4">
        Seu email salvo é:{" "}
        <span className="font-mono text-gray-800">{username}</span>
      </p>
      <button
        onClick={onLogout}
        className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full transition duration-150 shadow-md"
      >
        Sair
      </button>
    </div>
  );
};

export default ProfilePage;
