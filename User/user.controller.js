import jwt from "jsonwebtoken";

import userModel from "./user.model.js";
export default class userController {
  signUp(req, res) {
    const { name, email, password } = req.body;
    userModel.register(name, email, password);
    res
      .status(201)
      .json({ success: true, message: "You are registered successfully" });
  }

  signIn(req, res) {
    const { email, password } = req.body;

    const user = userModel.login(email, password);

    console.log(typeof (user));
    if (typeof (user) === "string") {
      res.status(404).json({ success: false, message: user });
    } else {
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        "iZHvEj5cDlYljE4KX8S7FK1x5VlfGMG2",
        {
          expiresIn: "1h",
        }
      );
      return res
        .status(200)
        .json({ sucess: true, message: user, token: token });
    }
  }
}
