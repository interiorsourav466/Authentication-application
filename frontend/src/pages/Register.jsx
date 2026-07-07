import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../api/axios";
import AuthLayout from "../components/AuthLayout";

function Register() {
  const navigate = useNavigate();

 const [form, setForm] = useState({

    first_name: "",
    last_name: "",
    email: "",
    dob: "",
    gender: "",
    password: "",
    confirm_password: "",

});

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/register/", form);

      localStorage.setItem("pendingEmail", form.email);

      toast.success(res.data.message || "Account Created");

      navigate("/verify-otp");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={submit} className="space-y-1.5 w-full">
        <h1
          className="
text-center
text-[#d40070]
text-3xl
font-extrabold
"
        >
          Create Account
        </h1>

        <p
          className="
text-center
text-sm
font-semibold
pb-3
"
        >
          Join Famunite and start your wellness journey
        </p>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label className="text-xs font-bold">First Name</label>

            <input
              className="
mt-1
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
              placeholder="First name"
              onChange={(e) => setForm({ ...form, first_name: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-bold">Last Name</label>

            <input
              className="
mt-1
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
              placeholder="Last name"
              onChange={(e) => setForm({ ...form, last_name: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold">Email or Phone</label>

          <input
            className="
mt-1
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
            placeholder="Enter Email or Phone"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        <div>
          <label className="text-xs font-bold">Gender</label>

          <select
            className="
mt-1
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="">Select Gender</option>

            <option value="M">Male</option>

            <option value="F">Female</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-bold">Date of Birth</label>

          <input
            type="date"
            className="
mt-1
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
          />
        </div>

        <input
          type="password"
          className="
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <input
          type="password"
          className="
h-9
w-full
border
rounded-xl
shadow-md
px-4
"
          placeholder="Confirm Password"
          onChange={(e) =>
            setForm({ ...form, confirm_password: e.target.value })
          }
        />

        <button
          type="submit"
          className=" h-9 w-full rounded-xl bg-[#d40070] text-white font-bold shadow-lg cursor-pointer "
        >
          Create Account
        </button>

        <div className="flex items-center gap-3">
          <div className="h-px bg-gray-400 flex-1" />

          <p className="text-xs">Or continue with</p>

          <div className="h-px bg-gray-400 flex-1" />
        </div>

        <button
          type="button"
          className="
h-9
w-full
border
rounded-xl
shadow-md
font-semibold
"
        >
          G Continue with Google
        </button>

        <p className="text-center text-xs">
          By creating, you agree to our
          <span className="text-[#d40070] font-bold">Terms of Service</span>
          <br />
          and
          <span className="text-[#d40070] font-bold">Privacy Policy</span>
        </p>

        <p className="text-center text-xs">
          Already have an account?
          <Link
            to="/login"
            className="text-green-500 font-bold ml-1 cursor-pointer"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Register;
