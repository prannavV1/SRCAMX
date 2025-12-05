import { useState } from 'react';
import Users from '../Data/Users.json';
import { useNavigate } from 'react-router-dom';

const Dummylogin = () => {
  const [Username, setUsername] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleChange = () => {
    const user = Users.find((u) => u.username === Username && u.password === Password);
    if (user) {
      navigate("/Dashboard", { state: { role: user.role } });
    } else {
      alert("Bad credentials");
    }
  };
  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Username"
        value={Username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <input
        type="password"
        placeholder="Password"
        value={Password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        onClick={handleChange}
        className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
      >
        Login
      </button>
    </div>
  );
};

export default Dummylogin;
