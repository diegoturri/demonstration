import express from "express";
import { Pool } from "pg";
const app = express();
const port = 8090;
const pool = new Pool({
    host: "db",
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    port: process.env.POSTGRES_PORT
});

app.use(express.json());

app.get("/transactions", async (req, res) => {
    try{
        const result = await pool.query("SELECT id, email, amount FROM transactions;");
        return res.status(200).json(result.rows);
    }catch(e){
        console.error(e);
        return res.status(500).send();
    }
});

app.listen(port, () => {
    console.log("Server is running at port: " + port);
});