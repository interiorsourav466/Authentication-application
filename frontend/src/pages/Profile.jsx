import { useEffect, useState } from "react";
import api from "../api/axios";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    api
      .get("/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setUser(res.data.data);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#fbf8f7] flex items-center justify-center">
      <div className="w-[450px] bg-white rounded-xl shadow-xl border border-[#d40070] p-10">
        <h1 className="text-[#d40070] text-4xl font-bold text-center">
          Profile
        </h1>

        <div className="mt-8 space-y-5 text-lg">
          <p>
            Name : {user.first_name} {user.last_name}
          </p>

          <p>Email : {user.email}</p>

          <p>Role : {user.role}</p>

          <p>Gender : {user.gender}</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;

