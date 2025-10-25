import {body} from "express-validator";

const userRegisterValidator = () =>{
return [
body("email")
.trim()
.notEmpty()
.withMessage("Email is required")
.isEmail()
.withMessage("Email is invalid"),
body("username")
.trim()
.notEmpty()
.withMessage("Username is required")
.isLowercase()
.withMessage("Username must be in lower case")
.isLength({ min: 3 })
.withMessage("Username must be at least 3 characterslong"),
body("password").trim().notEmpty().withMessage("Passwordis required"),
body("fullName").optional().trim(),
];
};

export {
    userRegisterValidator
};