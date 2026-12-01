const test = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { Pool } = require("pg");
const { json } = require("node:stream/consumers");
const pool = new Pool ({
    host: "db",
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: 5432
});

test("Create a valid user", async () => {
    const username = `test_${randomUUID().slice(0, 8)}`;
    const email = `${randomUUID()}@test.com`;
    try{
        const response = await fetch(
            "http://api:8090/users",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, email })
            }
        );

        assert.equal(response.status, 201);

        const user = await response.json();
        assert.equal(user.username, username);
        assert.equal(user.email, email);
    }finally{
        const result = await pool.query("DELETE FROM users WHERE email=$1;", [email]);

        if (result.rowCount === 0) {
            console.log("Test user wasn't deleted successfully")
        }
    }
});

test("Create a user with dupplicate username", async () => {
    const username = `test_${randomUUID().slice(0, 8)}`;
    const email1 = `${randomUUID()}@test.com`;
    const email2 = `${randomUUID()}@test.com`;
    try {
        const response1 = await fetch("http://api:8090/users", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({username:username, email:email1})
        });
        const response2 = await fetch("http://api:8090/users", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({username:username, email:email2})
        });

        assert.equal(response2.status, 500);
    }finally{
        const result = await pool.query("DELETE from users WHERE username=$1", [username]);
        if (result.rowCount === 0) {
            console.log("Test user wasn't deleted successfully")
        }
    }
});

test("Create a user with dupplicate email", async () => {
    const username1 = `test_${randomUUID().slice(0, 8)}`;
    const username2 = `test_${randomUUID().slice(0, 8)}`;
    const email = `${randomUUID()}@test.com`;
    try {
        const response1 = await fetch("http://api:8090/users", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({username:username1, email:email})
        });
        const response2 = await fetch("http://api:8090/users", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({username:username2, email:email})
        });

        assert.equal(response2.status, 500);
    }finally{
        const result = await pool.query("DELETE from users WHERE email=$1", [email]);
        if (result.rowCount === 0) {
            console.log("Test user wasn't deleted successfully")
        }
    }
});

test("Update user's username", async () => {
    const username = `test_${randomUUID().slice(0, 8)}`;
    const new_username = `test_${randomUUID().slice(0, 8)}`;
    const email = `${randomUUID()}@test.com`;
    let user_created;

    try {
        const creation_result = await pool.query("INSERT INTO users(username, email) VALUES($1, $2) RETURNING id, username, email;", [username, email]);
        assert.equal(creation_result.rowCount, 1);
        user_created = creation_result.rows[0];

        const response = await fetch("http://api:8090/users", {
            method: "PATCH",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({id:user_created.id, username:new_username})
        })

        // Asssert http response
        assert.equal(response.status, 200);

        const user_updated = await response.json();
        assert.equal(user_updated.username, new_username);
        assert.equal(user_updated.email, email);

        // Assert database state
        const db_state = await pool.query("SELECT username, email FROM users WHERE id=$1;", [user_created.id]);
        assert.equal(db_state.rowCount, 1);
        assert.equal(db_state.rows[0].username, new_username);
        assert.equal(db_state.rows[0].email, email);
    }finally{
        if (user_created !== undefined){
            const response = await pool.query("DELETE FROM users WHERE id=$1;", [user_created.id]);
            if (response.rowCount === 0){
                console.error("update user username test failed to delete created user");
            }
        }
    }
});

test("Update user's email", async () => {
    const username = `test_${randomUUID().slice(0, 8)}`;
    const email = `${randomUUID()}@test.com`;
    const new_email = `${randomUUID()}@test.com`;
    let user_created;

    try {
        const creation_result = await pool.query("INSERT INTO users(username, email) VALUES($1, $2) RETURNING id, username, email;", [username, email]);
        assert.equal(creation_result.rowCount, 1);
        user_created = creation_result.rows[0];

        const response = await fetch("http://api:8090/users", {
            method: "PATCH",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({id:user_created.id, email:new_email})
        })

        // Asssert http response
        assert.equal(response.status, 200);

        const user_updated = await response.json();
        assert.equal(user_updated.email, new_email);
        assert.equal(user_updated.username, username);

        // Assert database state
        const db_state = await pool.query("SELECT username, email FROM users WHERE id=$1;", [user_created.id]);
        assert.equal(db_state.rowCount, 1);
        assert.equal(db_state.rows[0].email, new_email);
        assert.equal(db_state.rows[0].username, username);
    }finally{
        if (user_created !== undefined){
            const response = await pool.query("DELETE FROM users WHERE id=$1;", [user_created.id]);
            if (response.rowCount === 0){
                console.error("update user username failed to delete created user");
            }
        }
    }
});

test("Update user's username and email simultaneously", async () => {
    const username = `test_${randomUUID().slice(0, 8)}`;
    const new_username = `test_${randomUUID().slice(0, 8)}`;
    const email = `${randomUUID()}@test.com`;
    const new_email = `${randomUUID()}@test.com`;
    let user_created;

    try {
        const creation_result = await pool.query("INSERT INTO users(username, email) VALUES($1, $2) RETURNING id, username, email;", [username, email]);
        assert.equal(creation_result.rowCount, 1);
        user_created = creation_result.rows[0];

        const response = await fetch("http://api:8090/users", {
            method: "PATCH",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({id:user_created.id, username:new_username, email:new_email})
        })
        

        // Asssert http response
        assert.equal(response.status, 200);

        const user_updated = await response.json();
        assert.equal(user_updated.username, new_username);
        assert.equal(user_updated.email, new_email);

        // Assert database state
        const db_state = await pool.query("SELECT username, email FROM users WHERE id=$1;", [user_created.id]);
        assert.equal(db_state.rowCount, 1);
        assert.equal(db_state.rows[0].username, new_username);
        assert.equal(db_state.rows[0].email, new_email);
    }finally{
        if (user_created !== undefined){
            const response = await pool.query("DELETE FROM users WHERE id=$1;", [user_created.id]);
            if (response.rowCount === 0){
                console.error("update user username failed to delete created user");
            }
        }
    }
});

test("Delete user by id", async () => {
    const username = `test_${randomUUID().slice(0, 8)}`;
    const email = `${randomUUID()}@test.com`;
    let user_created;

    try {
        const creation_result = await pool.query("INSERT INTO users(username, email) VALUES($1,$2) RETURNING id, username, email;", [username, email]);
        assert.equal(creation_result.rowCount, 1);
        user_created = creation_result.rows[0];

        const http_response = await fetch("http://api:8090/users/"+user_created.id, {
            method: "DELETE",
            headers: {
                "Content-type": "application/json"
            }
        });

        assert.equal(http_response.status, 204);

        const response = await pool.query("SELECT id FROM users WHERE id=$1;", [user_created.id]);
        assert.equal(response.rowCount, 0);
    }finally{
        const result = await pool.query("DELETE FROM users WHERE id=$1;", [user_created.id]);
        if (result.rowCount > 0){
            console.warn("Leftover test user cleaned up");
        }
    }
});