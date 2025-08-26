const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();

const UserModel = require("../models/user.model");

router.get("/", function (req, res) {
  res.send("welcome user router");
});
router.post("/create", async function (req, res) {
  try {
    const data = req.body;

    const saltRounds = 10;
    const hash = bcrypt.hashSync(data.password, saltRounds);
    data.password = hash;
    const response = await UserModel.create(data);
    res.status(201).json({
      message: "User Created successfully",
      response,
    });
  } catch (error) {
    res.status(400).json({
      message: "failed to create user",
      errorMsg: error.message,
      error,
    });
  }
});

router.get("/view", async function (req, res) {
  try {
    const results = await UserModel.find({});

    res.status(200).json({
      message: "user data retrived successfully",
      results,
    });
  } catch (error) {
    res.status(400).json({
      message: "failed to retrive users",
    });
  }
});
router.post("/login", async function (req, res) {
  try {
    const data = req.body;

    const isUserExist = await UserModel.findOne({
      email: data.email,
    });

    if (!isUserExist) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }
    const isPassValid = await bcrypt.compare(
      data.password,
      isUserExist.password
    );
    if (!isPassValid) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }
    res.status(201).json({
      message: "login successfully",
      isUserExist,
    });
  } catch (error) {
    res.status(400).json({
      message: "failed to login",
      errorMsg: error.message,
      error,
    });
  }
});

module.exports = router;
