const express = require("express");
const morgan = require("morgan");
const path = require("path");
const mysql = require("mysql2");
const myConnection = require("express-myconnection");

const app = express();

// importing routes
const productosRoutes = require("./routes/productos");

// settings

app.set("port", process.env.PORT || 3000);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// middleware
app.use(morgan("dev"));
app.use(
  myConnection(
    mysql,
    {
      host: "localhost",
      user: "root",
      password: "",
      port: 3306,
      database: "iasc",
    },
    "single",
  ),
);
app.use(express.urlencoded({ extended: false }));

// routes
app.use("/", productosRoutes);

//static files
app.use(express.static(path.join(__dirname, "public")));

app.listen(app.get("port"), () => {
  console.log("Server is running on port 3000");
});
