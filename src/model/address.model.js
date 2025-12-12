module.exports = (mongoose)=>{
    const schema = new mongoose.Schema({
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"users",
        },
        addressTitle: {
            type: String,
            default: "",
        },

        address1: {
            type: String,
            default: "",
        },

        address2: {
            type: String,
            default: "",
        },
        city:{
            type:String,
            default:"",
        },
        state:{
            type:String,
            default:"",
        },
        country:{
            type:String,
            default:"",
        },
        street:{
            type:String,
            default:"",
        },
        pincode:{
            type:Number,
            default:"",
        },
    });

    schema.set("toJSON", {
        transform: (doc, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
        },
    });
    return mongoose.model("addresses", schema);
}