const User = require('../models/user.model');
const generateToken = require('../utils/generateToken');

exports.registerUser = async  (data) => {
    const { name, email, password } = data;
    const userExists = await User.findOne({ email });
    if (userExists) {
        const error = new Error('User already exists');
        error.status = 400;
        throw error;        
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user);

    return {
         token ,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
             
    };

};

exports.loginUser = async (data) => {
    const { email, password } = data;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
        const error = new Error('Invalid credentials');
        error.status = 401;
        throw error;        
    }

    const token = generateToken(user);
    return {
         token ,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        },
             
    };
};