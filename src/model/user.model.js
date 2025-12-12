module.exports = (mongoose) => {
    const schema = new mongoose.Schema(
        {
            name:{
                type:String,
                default:"",
            },
            age:{
                type:Number,
                default:"",
            },
            mobile:{
                type:Number,
                default:"",
            },
            password:{
                type:String,
                default:"",
            },
            gender:{
                type:String,
                default:"",
            },
            email:{
                type: String,
                required: true,
                unique: true,
            },
        },
        {
            timestamps:true,
        }
    );

    schema.set("toJSON", {
        transform: (doc, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
        },
    });
    return mongoose.model("users",schema);
};