const express = require("express")
const cors = require("cors")
const dotenv = require('dotenv')
const bodyParser = require('body-parser')
const mongoose = require("mongoose")
dotenv.config()
const app = express()
const port = process.env.PORT || 3005
const connectionString = process.env.CLUSTER

const userRouter = require("./routes/user")
const bookRouter = require("./routes/book")

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use("/user" , userRouter)
app.use("/book" , bookRouter)

app.get("/test" , function (req,res) {
    res.status(200).json({
        message : "Server is running"
    })
})


mongoose.connect(connectionString)
  .then(() => {
    console.log("DB connected successfully");
  })
  .catch((err) => {
    console.log("Failed to connect DB");
    console.error(err);
  });



app.listen(port ,()=>{
console.log(`server listening on ${port}`);

})
