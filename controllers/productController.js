const Product = require("../models/productModel");

// הצגת כל המוצרים
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.render("products", { products });
    } catch (err) {
        res.render("products", { products: [] });
    }
};

// דף הוספת מוצר
exports.getAddProductPage = (req, res) => {
    res.render("addProduct");
};

// פעולת ההוספה
exports.addProduct = async (req, res) => {
    try {
        const { name, price, description, image } = req.body;
        await Product.create({ name, price, description, image });
        res.redirect("/product/products");
    } catch (err) {
        res.status(400).send("שגיאה בהוספה: " + err.message);
    }
};

// הוספה לסל
exports.purchaseProduct = async (req, res) => {
    if (!req.session.cart) req.session.cart = [];
    req.session.cart.push(req.params.id);
    req.session.save(() => {
        res.redirect("/product/products");
    });
};

// דף הסל
// החליפי את פונקציית getCartPage בקונטרולר שלך
exports.getCartPage = async (req, res) => {
    try {
        const cartIds = req.session.cart || [];
        
        // ספירת כמויות לכל מוצר
        const counts = {};
        cartIds.forEach(id => counts[id] = (counts[id] || 0) + 1);

        // שליפת המוצרים מה-DB
        const uniqueIds = Object.keys(counts);
        const products = await Product.find({ _id: { $in: uniqueIds } });

        // הצמדת הכמות לכל מוצר וחישוב סכום סופי
        let totalPrice = 0;
        const cartProducts = products.map(product => {
            const quantity = counts[product._id.toString()];
            const itemTotal = product.price * quantity;
            totalPrice += itemTotal;
            return {
                ...product._doc,
                quantity: quantity,
                itemTotal: itemTotal
            };
        });

        res.render("cart", { 
            cart: cartProducts, 
            totalPrice: totalPrice 
        });
    } catch (err) {
        res.status(500).send("שגיאה בטעינת הסל");
    }
};
// מחיקה
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect("/product/products");
    } catch (err) {
        res.status(500).send("שגיאה במחיקה");
    }
};

// דף עריכה
exports.getEditPage = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.render("editProduct", { product });
    } catch (err) {
        res.redirect("/product/products");
    }
};

// עדכון מוצר
exports.updateProduct = async (req, res) => {
    try {
        await Product.findByIdAndUpdate(req.params.id, req.body);
        res.redirect("/product/products");
    } catch (err) {
        res.status(500).send("שגיאה בעדכון");
    }
};
exports.getCheckoutPage = async (req, res) => {
    try {
        const cartIds = req.session.cart || [];
        if (cartIds.length === 0) return res.redirect("/product/cart");

        const products = await Product.find({ _id: { $in: cartIds } });
        
        // חישוב הסכום הכולל (כולל כמויות)
        let total = 0;
        const counts = {};
        cartIds.forEach(id => counts[id] = (counts[id] || 0) + 1);
        
        products.forEach(p => {
            total += p.price * counts[p._id.toString()];
        });

        res.render("checkout", { 
            totalPrice: total, 
            cartCount: cartIds.length 
        });
    } catch (err) {
        res.redirect("/product/cart");
    }
};
// פונקציה לביצוע התשלום בפועל (ריקון הסל)
exports.processPayment = (req, res) => {
    req.session.cart = []; // ריקון הסל אחרי התשלום
    req.session.save(() => {
        res.render("paymentSuccess");
    });
};
exports.processPayment = (req, res) => {
    req.session.cart = [];
    req.session.save((err) => {
        if (err) return res.redirect("/product/products");
        
        // כאן היה השינוי - השם חייב להיות בדיוק כמו הקובץ שלך
        res.render("paymentStatus"); 
    });
};