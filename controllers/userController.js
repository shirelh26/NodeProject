const User = require("../models/userModel");
const bcrypt = require("bcrypt");

// דף הרשמה
exports.getRegisterPage = (req, res) => res.render("register");

exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log("נתונים שהתקבלו:", { username, password }); // הדפסה לטרמינל שלנו
        
        const newUser = await User.create({ username, password });
        console.log("משתמש נוצר בהצלחה:", newUser);
        
        res.redirect("/user/login");
    } catch (err) {
        console.error("שגיאת הרשמה מלאה:", err); // זה יגיד לנו בטרמינל מה הבעיה
        res.status(400).send("שגיאה בהרשמה: " + err.message);
    }
};
// דף התחברות
exports.getLoginPage = (req, res) => res.render("login");

// ביצוע התחברות
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (user && await bcrypt.compare(password, user.password)) {
            req.session.user = user; // שמירת המשתמש בסשן
            return req.session.save(() => {
                res.redirect("/product/products");
            });
        } else {
            res.send("שם משתמש או סיסמה שגויים");
        }
    } catch (err) {
        res.status(500).send("שגיאה בהתחברות");
    }
};

// התנתקות
exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid');
        res.redirect("/user/login");
    });
};