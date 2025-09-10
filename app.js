import express from "express";
import {config} from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import { dbConnection } from "./database/dbConnection.js";
import {errorMiddleware} from "./middlewares/errorMiddleware.js";
import userRoute from "./router/user.routes.js";
import productRoute from "./router/product.route.js";
import saleRoute from "./router/sale.route.js";


const app = express()

config({path:"./config/config.env"})
app.use(
  cors({
    origin: [process.env.FRONTEND_URL, process.env.DASHBOARD_URL], // tes URLs front-end
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // ✅ corrigé
  })
);

app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use(fileUpload({
    useTempFiles : true,
    tempFileDir: "/tmp/",
})
);

app.use("/api/user", userRoute);
app.use("/api/products", productRoute);
app.use("/api/sale", saleRoute);


dbConnection();

app.use(errorMiddleware);
export default app;