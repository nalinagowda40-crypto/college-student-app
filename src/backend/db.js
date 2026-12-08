const mysgl = require("mysql2")
const db =  mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "root",
    database : "college_management"
})
db.connect(( error)=>{
    if(error){
            console.log("MYSQL Connection Failed");
            console.log(error);
            return;
        }
        console.log("MYSQL Connected successfully");
    }


);
module.exports = db