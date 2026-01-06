const UserModel = require('../models/UserModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { username, email, phone_number, password } = req.body;

        if (!username || !email || !password || !phone_number) {
            return res.status(400).json({ message: "جميع الحقول مطلوبة" });
        }

        const userExists = await UserModel.checkExistingUser(email, phone_number);
        if (userExists) {
            return res.status(400).json({ message: "المستخدم موجود مسبقاً" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await UserModel.create(username, email, phone_number, hashedPassword);
        res.status(201).json({ message: "تم إنشاء الحساب بنجاح" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        // طباعة البيانات للتأكد من وصولها من Flutter
        console.log("Login Attempt:", req.body);

        const { email, password } = req.body;

        // التحقق من وجود القيم لمنع خطأ SQL
        if (!email || !password) {
            return res.status(400).json({ message: "البريد وكلمة المرور مطلوبان" });
        }

        const user = await UserModel.findByCredentials(email);
        if (!user) {
            return res.status(404).json({ message: "المستخدم غير موجود" });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(400).json({ message: "كلمة المرور غير صحيحة" });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({ token, user: { id: user.id, username: user.username, role: user.role } });
    } catch (error) {
        console.error("Controller Error:", error);
        res.status(500).json({ message: "خطأ في السيرفر" });
    }
};