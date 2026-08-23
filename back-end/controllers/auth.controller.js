const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {

    try {
        const { identifier, password } = req.body;

        if (!identifier || !password) {
            return res.status(400).json({
                message: "❌ กรุณากรอกข้อมูลให้ครบถ้วน"
            });
        }
        // ดึงข้อมูลจากตาราง users โดยใช้ username หรือ email ที่ส่งมา 
        const sql = `
            SELECT
                user_id,
                username,
                email,
                hash_password,
                role
            FROM users
            WHERE username = ? OR email = ?
            LIMIT 1
        `;
        const [users] = await db.query(sql, [identifier, identifier]);
        // ตรวจสอบจำนวนของข้อมูล ที่ได้จากการดึง

        // console.log("Rows:",users);
        if (users.length === 0) {
            return res.status(401).json({
                message: "❌ ไม่พบบัญชีผู้ใช้นี้กรุณาตรวจสอบ username หรือ email ของท่านให้ถูกต้อง"
            });

        }
        // รับค่าที่ได้จากการดึงข้อมูลหากมีค่า เเต่ถ้าไม่มีจะให้เป็น 0 ไว้ก่อน
        const user = users[0];

        // ตรวจสอบความถูกต้องของ password 
        const isMatch = await bcrypt.compare(
            password,
            user.hash_password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "❌ รหัสผ่านไม่ถูกต้อง"
            });
        }

        const token = jwt.sign(
            {
                user_id: user.user_id,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );
        
        return res.status(200).json({
            message: "Login สำเร็จ",
            token: token,
            user: user
        });
    }
    catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            message: "เกิดข้อผิดพลาดที่ Server"
        });
    }
}


module.exports = {
    login
};

