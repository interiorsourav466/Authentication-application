import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaGoogle, FaRegEye, FaRegUser } from "react-icons/fa6";

import api from "../api/axios";
import AuthLayout from "../components/AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await api.post("/login", form);

      localStorage.setItem("token", res.data.data.access);

      toast.success("Login Success");

      navigate("/profile");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={submit} className="space-y-5">
        <h1 className="text-center text-[#d40070] text-4xl font-extrabold">
          Welcome Back!
        </h1>

        <p className="text-center font-semibold text-lg">
          Sign in to continue to your account
        </p>

        <div>
          <label className="font-bold text-sm">Email Address</label>

          <div className="relative mt-2">
            <FaRegUser className="absolute top-5 left-4 text-green-400" />

            <input
              className="w-full h-14 rounded-xl border shadow-md pl-12 outline-none"
              placeholder="Enter your email"
              onChange={(e) =>
                setForm({
                  ...form,
                  identifier: e.target.value,
                })
              }
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between">
            <label className="font-bold text-sm">Password</label>

            <span className="text-green-500 text-sm">Forgot Password?</span>
          </div>

          <div className="relative mt-2">
            <input
              type="password"
              className="w-full h-14 rounded-xl border shadow-md px-5 outline-none"
              placeholder="Enter your password"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />

            <FaRegEye className="absolute right-5 top-5 text-gray-400" />
          </div>
        </div>

        <label className="flex gap-2 text-gray-500 text-sm">
          <input type="checkbox" />
          Remember me
        </label>

        <button
          disabled={loading}
          className="w-full h-14 bg-[#d40070] rounded-xl text-white font-bold shadow-lg"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <p className="text-center font-semibold">or</p>

        <button
          type="button"
          className="w-full h-14 rounded-xl border shadow-md flex items-center justify-center gap-3"
        >
          <FaGoogle />
          Continue with Google
        </button>

        <p className="text-center text-gray-500">
          Don’t have an account?
          <Link to="/register" className="text-green-500 font-bold">
            Sign Up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;

