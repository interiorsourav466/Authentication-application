import jwt from "jsonwebtoken";

export const accessToken = (id) => {
  return jwt.sign(
    {
      user_id: id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "15m",
    },
  );
};

export const refreshToken = (id) => {
  return jwt.sign(
    {
      user_id: id,
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: "7d",
    },
  );
};
