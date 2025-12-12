const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const httpException = require("../../utils/httpExeption.utils");
const commonUtils = require("../../utils/common.utils");
const jwt = require("jsonwebtoken");
const db = require("../../model");
const mongoose = require("mongoose")

class userController{
    SignUp = async (req, res, next) => {
        var errors = validationResult(req);
        if (!errors.isEmpty()) {
            errors = commonUtils.mergeErrors(errors.errors);
            throw new httpException(400, "Validation Failed", { errors:errors });
        } 
        else {
            const { name, age, mobile, gender, email, password } = req.body;

            // check email already exists
            const existingUser = await db.user.findOne({ email });
            if (existingUser) {
            throw new httpException(422, "Validation Failed", {
                errors: {
                email: ["Email already exists"],
                },
            });
            }


            // hash password
            const hashedPassword = await bcrypt.hash(password, 8);

            const userData = {
            name,
            age,
            mobile,
            gender,
            email,
            password: hashedPassword,
            };

            const user = new db.user(userData);
            await user.save();

            return res.status(201).send({
            status: 1,
            statusCode: 201,
            msg: "Signup successful",
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
            });
        }
    };

    SignIn = async (req, res, next) => {
        var errors = validationResult(req);
        if (!errors.isEmpty()) {
            errors = commonUtils.mergeErrors(errors.errors);
            throw new httpException(400, "Validation Failed", { errors });
        } 
        else {
            const { email, password } = req.body;

            // check user exists
            const user = await db.user.findOne({ email });
            if (!user) {
            throw new httpException(401, "Invalid email or password");
            }

            // compare password
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
            throw new httpException(401, "Invalid email or password");
            }

            // generate token
            const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET || "secretkey",
            { expiresIn: "7d" }
            );

            return res.status(200).send({
            status: 1,
            statusCode: 200,
            msg: "Login successful",
            token: token,
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
            });
        }
    };
    
    GetProfile = async(req,res,next) => {
        var userId = req.user._id;
        // console.log("currentuser",userId);  
        var user = await db.user.findById(userId);
        console.log("user",user);
        
        if(!user){
            return res.status(400).send({message: "No user fonud..."});
        }
        var address = await db.address.find();
        console.log("address",address);
        
        var getData = {
            id : user.id,
            name : user.name,
            age : user.age,
            mobile : user.mobile,
            gender : user.gender,
            email : user.email,
            address : address
        }
        return res.status(200).send({
            status: 1,
            statusCode: 200,
            msg : "User profile fetch successfully...",
            data : getData,
        });
    };

}

module.exports = new userController();