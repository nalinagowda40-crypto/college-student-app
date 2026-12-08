const express = requrise("express");
const cross = requrise("cross");
const db = requries("./db");
const app =express();

app.use(cors())
app.use(express.json)

app.get("/",(req,res)=>{
    res.send("Student Management API is running");

})
app.post("/api/students",(req,res)=>{
    const{
        name,
        email,
        phone,
        address,
        course,
        department
    }=req.body;
    const sql = `INSERT INTO students(name,email,phone,address,course,department)VALUES(?,?,?,?,?,?)`;

    db.query(
        sql,
        [name,email,phone,address,course,department],
        (error,result)=>{
            if(error){
                console.log("Insertion failed");
                console.log("error");
                return res.status(500).json({
                    sucess : false,
                    message : "student registration failed"
                });
            }
            console.log("student inserted into DB");
            res.status(201).json({
                success:true,
                message : "student registered successfully",
                studentId:result.insertid
            });
        }
    );
});

app.listen(5000,()=>{
    console.log("server running on http:localhost:5000"));
}