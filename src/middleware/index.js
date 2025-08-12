const { authService } = require("../service");

const { verifyToken } = authService;

const verifyUser = async (req, res, next) => {
  if (
    req.headers["x-access-token"] &&
    req.headers["x-access-token"].length > 0 &&
    req.headers["x-access-token-type"]
  ) {
    const access_token = req.headers["x-access-token"].toString();
    const token_type = req.headers["x-access-token-type"];
    const { zone } = req.headers;
    // if access_token does not exist
    if (!access_token || !token_type) return res.sendStatus(401);
    try {
      const userDetails = await verifyToken(access_token);

      if (userDetails && userDetails?.systemUserId) {
        req.userId = userDetails.userId;
        req.email = userDetails.email;
        next();
      } else {
        // user does not exist
        return res.sendStatus(403);
      }
    } catch (error) {
      // token expired
      return res.sendStatus(401);
    }
  } else {
    res.status(403).send({ error: "UnAuthorized Access" });
  }
};

module.exports = { verifyUser };
