const express = require("express");
const router = express.Router();
const db = require("../database");

// Register User
router.post("/register", (req, res) => {

    const { name, email, phone, password } = req.body;

    const sql = "INSERT INTO users(name,email,phone,password) VALUES(?,?,?,?)";

    db.query(sql, [name, email, phone, password], (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Registration Failed",
                error: err
            });
        }

        res.json({
            success: true,
            message: "User Registered Successfully"
        });

    });

});

module.exports = router;