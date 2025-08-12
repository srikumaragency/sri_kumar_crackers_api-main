const { authService } = require("../service");

const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ msg: "All the required fields are needed" });
  }
  try {
    const result = await authService.checkUserCredentials(username, password);
    return res.status(200).json({ ...result });
  } catch (error) {
    return res.status(400).send({ message: error?.message || "" });
  }
};

const refreshToken = (req, res) => {
  const REFRESH_TOKEN = req.headers["x-access-token"]?.toString();

  if (!REFRESH_TOKEN) {
    return res.status(400).json({ msg: "refresh_token header is required" });
  }

  return authService
    .generateAccessTokenByRefreshToken(REFRESH_TOKEN)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      return res.status(400).send({ message: err?.message || "" });
    });
};

module.exports = { login, refreshToken };
