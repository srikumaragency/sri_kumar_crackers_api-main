const jwt = require("jsonwebtoken");
const { SystemUser } = require("../model");

const JWT_CONFIG = {
  JWT_ISSUER: "skc",
  JWT_SECRET_FOR_ACCESS_TOKEN: process.env.JWT_SECRET_FOR_ACCESS_TOKEN,
  JWT_ACCESS_TOKEN_EXPIRY_SECONDS: 60 * 60 * 1, // 1 hour

  JWT_SECRET_FOR_REFRESH_TOKEN: process.env.JWT_SECRET_FOR_REFRESH_TOKEN,
  JWT_REFRESH_TOKEN_EXPIRY_SECONDS: 60 * 60 * 24, // 24 hours,
};

const createToken = (user, type = "access_token") => {
  const secret =
    type === "access_token"
      ? JWT_CONFIG.JWT_SECRET_FOR_ACCESS_TOKEN
      : JWT_CONFIG.JWT_SECRET_FOR_REFRESH_TOKEN;

  const expiry =
    type === "access_token"
      ? JWT_CONFIG.JWT_ACCESS_TOKEN_EXPIRY_SECONDS
      : JWT_CONFIG.JWT_REFRESH_TOKEN_EXPIRY_SECONDS;

  let payload = {
    iss: JWT_CONFIG.JWT_ISSUER,
    email: user.email || "",
    systemUserId: user.systemUserId,
  };

  // expiry - token expiry time
  return jwt.sign(payload, secret, { expiresIn: expiry });
};

const generateUserTokens = (user) => {
  try {
    const access_token = createToken(user);
    const refresh_token = createToken(user, "refresh_token");
    return { access_token, refresh_token };
  } catch (error) {
    throw error;
  }
};

const checkUserCredentials = async (username, password) => {
  try {
    const user = await SystemUser.findOne({ where: { username } });
    if (!user) {
      throw Error("User does not exist");
    }
    if (user.password === password) {
      const tokens = generateUserTokens(user);
      return tokens;
    } else {
      throw Error("Invalid Email or Password");
    }
  } catch (error) {
    throw error;
  }
};

const generateAccessTokenByRefreshToken = async (refresh_token) => {
  try {
    const payload = await verifyToken(refresh_token, "refresh_token");
    const data = {
      email: payload?.email,
      userId: payload.userId,
    };
    const access_token = await createToken(data);
    return { access_token, refresh_token };
  } catch (error) {
    throw error;
  }
};

const verifyToken = (token, type = "access_token") => {
  const secret =
    type === "access_token"
      ? JWT_CONFIG.JWT_SECRET_FOR_ACCESS_TOKEN
      : JWT_CONFIG.JWT_SECRET_FOR_REFRESH_TOKEN;

  return new Promise((resolve, reject) => {
    return jwt.verify(token, secret, async (err, payload) => {
      if (err) {
        return reject(err); // the err contains JWT error data
      }
      // this payload conatins user data
      return resolve(payload);
    });
  });
};

module.exports = {
  checkUserCredentials,
  generateAccessTokenByRefreshToken,
  verifyToken,
};
