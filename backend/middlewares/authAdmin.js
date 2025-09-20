const jwt = require('jsonwebtoken');

// admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const { atoken } = req.headers;
    if (!atoken) {
      return res.json({ success: false, message: 'Token Failed Authorized Login Again' });
    }

    const token_decode = jwt.verify(atoken, process.env.JWT_SECRET);
    if (token_decode !== "pavangowdats10@gmail.com123456789") {
      return res.json({ success: false, message: 'Cant verifiy Authorized Login Again' });
    }

    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

module.exports = authAdmin;
