const mongoose = require("mongoose");
const { validationResult } = require("express-validator");
const dotenv = require("dotenv");
const httpException = require("../../utils/httpExeption.utils");
const commonUtils = require("../../utils/common.utils");
const jwt = require("jsonwebtoken");
const db = require("../../model");

dotenv.config();

class addressController{
  CreateAddress = async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if(!errors.isEmpty()){
        const mergeErrors = commonUtils.mergeErrors(errors.errors);
        throw new httpException(400,"Validation failed",{
            errors:mergeErrors,
        });
      } else {
        const userId = req.user._id;
        const adddressData = await db.address.create({
          userId:userId,
          addressTitle : req.body.addressTitle,
          address1 : req.body.address1,
          address2 : req.body.address2,
          city : req.body.city,
          state : req.body.state,
          street : req.body.street,
          country : req.body.country,
          pincode : req.body.pincode,
        })
        return res.status(201).json({
            status: 1,
            message: "Address created successfully",
            data: adddressData,
        });
      }
    } catch (error) {
        next(error);
    }
  };

  GetAddress = async (req, res, next) => {
    try{
      const userId = req.user._id;
      console.log("userid",userId);

      const address = await db.address.find({ userId : userId});
      console.log("address_id",address);
      
      if(!address){
        return res.status(400).send({message: "No address found for this user..."});
      }
       const getAddressData = address.map(address => ({
          addressId: address._id,
          userId: address.userId,
          addressTitle: address.addressTitle,
          address1: address.address1,
          address2: address.address2,
          city: address.city,
          state: address.state,
          country: address.country,
          pincode: address.pincode,
        }));
      return res.status(200).send({
        status: 1,
        statusCode : 200,
        msg : "Fetch mulitple address for one user......",
        data : getAddressData,
      })
    }
    catch(error){
      next(error);
    }
  }
  SetPagination = async (req, res, next) => {
    try {
      const userId = req.user._id;

      const page = parseInt(req.body.page) || 0;
      const limit = parseInt(req.body.limit) || 5;
      console.log("limit",limit);

      const start = (page - 1 ) * page;
      console.log("start",start);
      
      const addresses = await db.address
        .find({ userId: userId })
        .skip(start)
        .limit(limit)

      return res.status(200).json({
        status: 1,
        message: "Address data fetched successfully",
        data: addresses,
      });
    } catch (error) {
      next(error);
    }
  };
}
module.exports = new addressController();