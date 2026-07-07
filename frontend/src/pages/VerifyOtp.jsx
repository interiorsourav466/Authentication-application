import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaLock } from "react-icons/fa6";

import api from "../api/axios";
import AuthLayout from "../components/AuthLayout";

function VerifyOtp() {
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState(
    localStorage.getItem("pendingEmail") || "",
  );

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/verify-otp", {
        identifier,
        otp: otp.join(""),
      });

      toast.success("Account Verified");

      navigate("/login");
    } catch (error) {
      toast.error("OTP Failed");
    }
  };

  const changeOtp = (i, value) => {
    const data = [...otp];
    data[i] = value.slice(-1);

    setOtp(data);

    if (value && i < 5) {
      document.getElementById(`otp-${i + 1}`)?.focus();
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={submit} className="space-y-6">
        <h1 className="text-[#d40070] text-4xl font-extrabold">
          OTP Verification
        </h1>

        <label className="font-bold">Email Address</label>

        <input
          value={identifier}
          className="w-full h-14 rounded-xl border shadow-md px-5"
          onChange={(e) => setIdentifier(e.target.value)}
        />

        <h2 className="font-semibold text-lg">Enter 6-digit OTP</h2>

        <div className="flex justify-between">
          {otp.map((item, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              value={item}
              className="w-12 h-12 border rounded-xl shadow-md text-center text-xl"
              onChange={(e) => changeOtp(i, e.target.value)}
            />
          ))}
        </div>

        <p className="text-center text-gray-500">Resend OTP in 00:45</p>

        <button className="w-full h-14 bg-[#d40070] text-white rounded-xl font-bold shadow-lg">
          Verify
        </button>

        <div className="bg-pink-300 rounded-xl p-4 flex justify-center gap-3 text-sm text-center">
          <FaLock />
          <span>
            Your information is secure with us.
            <br />
            We never share your details
          </span>
        </div>

        <Link to="/login" className="block text-center text-green-500">
          Back to Login
        </Link>
      </form>
    </AuthLayout>
  );
}

export default VerifyOtp;

