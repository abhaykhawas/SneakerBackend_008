const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
    try{
        let token;

        // 1. Checks for authorization header
        if(req.headers.authorization) {
            token = req.headers.authorization
        }

        if(!token) {
            return res.status(401).json({message: "Not authorized, token missing."})
        }


        // 2. Token verify
        const decoded = jwt.verify(token, process.env.JWT_SECRET)


        req.user = decoded
        
        next()

        
    }
    catch(err) {
        return res.status(401).json({"message" : "Invalid Token", error : err.message})
    }
}

module.exports = protect