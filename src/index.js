import express from "express"
import Userrouter from "./router/userRouter.js"
import indexRouter from "./router/indexRouter.js"
import morgan from "morgan";
// import loggingMiddleware from "./utils/logMiddleware.js"


const app = express();
app.use(express.json())
app.use(morgan("dev"))

app.use("/api/users", Userrouter)
app.use(indexRouter) 

// app.use(loggingMiddleware) 




app.listen(3000, () => {
    console.log("SERVER JALAN DI : http://localhost:3000/api/users")
})