const bcrypt = require("bcryptjs");
const db = require("../../model");
const { validationResult } = require("express-validator");
const commonUtils = require("../../utils/common.utils");
const httpException = require("../../utils/httpExeption.utils");

class AdminController {

    // admin add users
    AddUserByAdmin = async (req, res) => {
        var errors = validationResult(req);
        if (!errors.isEmpty()) {
            errors = commonUtils.mergeErrors(errors.errors);
            throw new httpException(400, "Validation Failed", { errors });
        } else {
            const { name, email, password, isActive } = req.body;

            // check email exists
            const existingUser = await db.adminUser.findOne({ email });
            if (existingUser) {
            throw new httpException(422, "Validation Failed", {
                errors: { email: ["Email already exists"] },
            });
            }

            // encrypt password
            const hashedPassword = await bcrypt.hash(password, 8);

            const user = new db.adminUser({
            name,
            email,
            password: hashedPassword,
            role: 0,               // user
            isActive: isActive ?? 1
            });

            await user.save();

            return res.status(201).send({
            status: 1,
            statusCode: 201,
            msg: "User added successfully by admin",
            data: user
            });
        }
    };

    GetUsers = async (req, res, next) => {
        try {
            const userId = req.query.id;

            const user = await db.adminUser.findById(
            userId,
            { email: 1, password: 1 } 
            );
            console.log("users",user);
            
            if (!user) {
            throw new httpException(404, "User not found");
            }

            return res.status(200).send({
            status: 1,
            statusCode: 200,
            msg: "User fetched successfully",
            data: {
                id: user.id,
                email: user.email,
                password: user.password 
            }
            });
        } catch (error) {
            next(error);
        }
    };

    //user login
    SignIn = async (req, res) => {
        var errors = validationResult(req);
        if (!errors.isEmpty()) {
            errors = commonUtils.mergeErrors(errors.errors);
            throw new httpException(400, "Validation Failed", { errors });
        } else {
            const { email, password } = req.body;

            const user = await db.adminUser.findOne({ email, role: 0 });
            if (!user) {
            throw new httpException(401, "Invalid email or password");
            }

            // check active
            if (user.isActive === 0) {
            throw new httpException(
                403,
                "Your account is deactivated. Please contact admin"
            );
            }

            // compare password
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
            throw new httpException(401, "Invalid email or password");
            }

            return res.status(200).send({
            status: 1,
            statusCode: 200,
            msg: "Login successful",
            data: {
                id: user.id,
                name: user.name,
                email: user.email
            }
            });
        }
    };

    //update user status
    UpdateUserStatus = async (req, res) => {
        const { userId, isActive } = req.body;

        const user = await db.adminUser.findByIdAndUpdate(
            userId,
            { isActive },
            { new: true }
        );

        if (!user) {
            throw new httpException(404, "User not found");
        }

        res.send({
            status: 1,
            msg: "User status updated",
            data: {
            id: user.id,
            isActive: user.isActive
            }
        });
    };

}

module.exports = new AdminController();
