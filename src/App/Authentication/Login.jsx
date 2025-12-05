import { useState } from 'react'
import Authsignup from './AuthSignup'
import Authlogin from './Authlogin'

const Login = () => {
  const [authenticated, setAuthenticated] = useState(true);
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
        <div className="flex flex-col items-center mb-6">
          <div className=" px-1 py-6 bg-indigo-100 text-black flex items-center justify-center rounded-full mb-3">
            <h1 className="text-2xl font-bold text-gray-800">AMEX</h1>
          </div>
        </div>
        {authenticated ? (
          <>
            <Authsignup />
            <p className="text-center mt-4 text-sm">
              Already a user?{" "}
              <button
                onClick={() => setAuthenticated(false)}
                className="text-gray-500 hover:underline"
              >
                Login
              </button>
            </p>
          </>
        ) : (
          <>
            <Authlogin />
            <p className="text-center mt-4 text-sm">
              Don’t have an account?{" "}
              <button
                onClick={() => setAuthenticated(true)}
                className="text-gray-500 hover:underline"
              >
                Sign up
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Login