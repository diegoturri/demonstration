const express = require('express');
const app = express();
const port = 8090;
const { Pool } = require('pg');
const { isValidEmail } = require('./validation/email');
const { isValidUsername } = require("./validation/username");
const { isValidId } = require("./validation/id");
const pool = new Pool({
    host: "db",
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 5432 
});

app.use(express.json());

app.get("/users", async (req, res) => {
    try {
        const result = await pool.query("SELECT id, username, email FROM users");
        return res.status(200).json(result.rows);
    }catch(e){
        console.error(e);
        return res.status(500).json({error: "Can't retrieve the list of users from the database"});
    }
});

app.get("/users/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!isValidId(id)){
        return res.status(400).json({error: "The given id is not valid"});
    }

    try{
        const result = await pool.query("SELECT id, username, email FROM users WHERE id=$1;", [id]);

        if (result.rowCount === 0){
            return res.status(404).json({error: "User not found"});
        }

        return res.status(200).json(result.rows[0]);
    }catch(e){
        console.error(e);
        return res.status(500).json({error: "Failed to retrieve user"});
    }
});

app.post("/users", async (req, res) => {
    let { username, email } = req.body ?? {};

    if(!isValidEmail(email) || !isValidUsername(username)){
        return res.status(400).json({error:"Username or email are invalid"})
    }

    try {
        const result = await pool.query("INSERT INTO users(username, email) VALUES($1, $2) RETURNING id, username, email;", [username, email]);
        return res.status(201).json(result.rows[0]);
    }catch(e){
        console.error(e);
        return res.status(500).json({error: "User couldn't be created"});
    }
});

app.patch("/users", async (req, res) => {
    const { id, username, email } = req.body ?? {};

    if (!id || !isValidId(id) || (username !== undefined && !isValidUsername(username)) || (email !== undefined && !isValidEmail(email))){
        return res.status(400).json({message: "id, username, or email are invalid"});
    }

    if (username === undefined && email === undefined){
        return res.status(400).json({error: "No fields to update"});
    }
    
    try{
        const result = await pool.query("UPDATE users SET username=COALESCE($1, username), email=COALESCE($2, email) WHERE id=$3 RETURNING username, email;", [username, email, id]);

        if (result.rowCount === 0){
            return res.status(404).json({error: "User not found"});
        }

        return res.status(200).json(result.rows[0]);
    }catch(e){
        if (e.code === "23505") {
            return res.status(409).json({
                error: "Username or email already exists"
            });
        }

        console.error(e);
        return res.status(500).json({error: "Couldn't update the user"});
    }
});

app.delete("/users/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!isValidId(id)){
        return res.status(400).json({error: "id is not valid"});
    }

    try{
        const response = await pool.query("DELETE FROM users WHERE id=$1;", [id]);
        if (response.rowCount === 0){
            return res.status(404).json({error: "User not found"});
        }
        return res.status(204).send();
    }catch(e){
        console.error(e);
        return res.status(500).json({error: "User couldn't be deleted"});
    }
});

app.listen(port, () => {
    console.log("Server is running on port: " + port);
});