const mongoose = require('mongoose')

const connection = async () => {
    try {

        await mongoose.connect("mongodb+srv://jagrutikoli1204:jagrutikoli1204@cluster0.96fv0jv.mongodb.net/instagramDB")
        console.log('DB connection done');
        
    } catch (err) {
        console.log("DB connnection failed");
    }
}

connection()

module.exports = connection