import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Authlogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const click = () => {
    navigate("/Dashboard");
    // fetch("http://localhost:8090/auth/login", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ 
    //     email:email, 
    //     password:password, 
    //   }),
    // })
    //   .then((res) => res.json())
    //   .then((data) => {
    //     navigate("/Dashboard", { state: { role: data.user.roleId } });
    //   });
  };

  return (
    <div className="space-y-4">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
      />
      <button
        onClick={click}
        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Login
      </button>
    </div>
  );
};

export default Authlogin;
