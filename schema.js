const Joi = require("joi");

module.exports.ListingSchema=Joi.object({
listing:Joi.object({
title:Joi.string().required(),
price:Joi.number().required().min(0),
image:Joi.string().allow("",null),
description:Joi.string(),
country:Joi.string().allow(""),
location:Joi.string().allow()

}).required()
})


module.exports.reviewSchema=Joi.object({
    review:Joi.object({
rating:Joi.number().required().min(1).max(5),
comment:Joi.string().required()
    }).required()

})


