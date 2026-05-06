const Product = require("../models/productModel");

const checkProductExists = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).send("המוצר לא נמצא במערכת");
        }

        req.product = product;
        next(); 
    } catch (err) {
        res.status(500).send("שגיאת שרת: מזהה מוצר (ID) לא תקין");
    }
};

module.exports = checkProductExists;