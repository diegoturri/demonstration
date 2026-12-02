const jwt = require('jsonwebtoken');
const { pool } = require('./db');

async function authenticateUser(email, password){
    const response = await pool.query("SELECT id, password_hash FROM users WHERE email=$1;", [email]);
    const user = response.rows[0];
    if (!user){
        return null;
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid){
        return null;
    }

    return generateWebToken(user.id);
}