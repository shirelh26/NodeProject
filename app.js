require('dotenv').config();
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require('method-override');
const session = require('express-session');

require('./db/config');

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method')); 

app.use(session({
    secret: process.env.JWT_SECRET || 'MusicStore123',
    resave: false,
    saveUninitialized: true
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    res.locals.session = req.session;
    if (!req.session.cart) req.session.cart = [];
    next();
});

app.use("/product", require("./routers/productRouter"));
app.use("/user", require("./routers/userRouter"));

app.get("/", (req, res) => res.redirect("/product/products"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server ready at http://localhost:${PORT}`));