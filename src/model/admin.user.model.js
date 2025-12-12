module.exports = (mongoose) => {
    const schema = new mongoose.Schema(
        {
            name :{
                type : String,
                default : "",
            },
            email :{
                type : String,
                default : "",
            },
            password : {
                type : String,
                default : "",
            },
            role :{
                type : String,
                default : 0, // 0 for user
            },
            isActive :{
                type : Number,
                default : 1, // 1 for true
            },
        },
        {
            timestamps : true,
        }
    );

    schema.set("toJSON", {
        transform: (doc, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
        },
    });
    return mongoose.model("adminUser",schema);
};