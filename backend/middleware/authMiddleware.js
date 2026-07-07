import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "No token",
    });
  }

  try {
    token = token.split(" ")[1];

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decode.user_id,
    };

    next();
  } catch (error) {
    res.status(401).json({
      message: "Token failed",
    });
  }
};
