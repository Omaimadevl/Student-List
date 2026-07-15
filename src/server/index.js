import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.listen(3001, () => console.log("server is running on port 3001, you are connected"));

const students = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Sara" },
];

app.get("/", (req, res) => {
    res.send("Hello World! This message is coming from the server");
});

app.get("/students",(req,res)=>{
    res.json(students);
})