interface NavbarProps {
  openModal: (type: 'login' | 'signup') => void;
}

function Navbar({ openModal }: NavbarProps) {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md fixed top-0 w-full z-50">
      <div className="flex items-center flex-wrap">
        <img src="/src/assets/photos/Logo.png" alt="Suivi de dépense" className="h-15 mr-2" />
        <span className="text-black font-bold">
          Expenses <br /> tracker
        </span>
      </div>

      <div className="flex flex-wrap gap-15">
        <a href="#home" className="text-purple-950 cursor-pointer transition duration-300 hover:scale-120">Home</a>
        <a href="#about" className="text-purple-950 cursor-pointer transition duration-300 hover:scale-120">About</a>
        <a href="#features" className="text-purple-950 cursor-pointer transition duration-300 hover:scale-120">Fonctionnalités</a>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={() => openModal("login")}
          className="text-purple-950 border border-purple-950 px-4 py-2 rounded-2xl w-28 cursor-pointer hover:bg-purple-950 hover:text-white transition duration-300"
        >
          Login
        </button>
        <button
          onClick={() => openModal("signup")}
          className="bg-purple-950 text-white px-4 py-2 rounded-2xl border-none w-28 cursor-pointer hover:bg-gray-400 hover:text-purple-950 transition duration-300"
        >
          Signup
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
