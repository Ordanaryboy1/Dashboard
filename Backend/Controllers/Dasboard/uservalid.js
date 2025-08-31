const joi = require('joi');


const Schema = joi.object({
userid: joi.string().required(),
username: joi.string().required(),
useremail: joi.string().required(),
password: joi.string().required(),



});

const validateSchema = (req, res, next) => {
    const {error} = Schema.validate(req.body);
    if(error){
        return res.send('Invalid req');
    }
    
    next()
}

module.exports = validateSchema;