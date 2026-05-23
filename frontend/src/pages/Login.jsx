import React from "react";

const Login = () => {
  return (

    <div className="min-h-screen flex items-center justify-center bg-[#f7f5f3]">

      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">

        <h1 className="text-4xl font-serif font-bold text-center text-[#4b3124] mb-2">
          CRM Login
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to continue
        </p>

        <form className="space-y-5">

          {/* Email */}
          <div>
            <label className="block mb-2 text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#4b3124]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-gray-700">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#4b3124]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#4b3124] text-white py-3 rounded-lg hover:opacity-90"
          >
            Login
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;