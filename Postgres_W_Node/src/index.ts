
import express from "express";
import { Client } from "pg";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const pgClient = new Client({
    user: "neondb_owner",
    password: process.env.DB_PASS,
    port: 5432,
    host: process.env.DB_HOST,
    database: "neondb",
    ssl: true
});

async function main() {
    await pgClient.connect();

    console.log("PostgreSQL connected");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
}


app.post("/user", async (req, res) => {

    const { username, email, password } = req.body;
    const { city, country, street, pincode } = req.body;

    try {
        await pgClient.query("BEGIN");

      
        const insertQuery = `
            INSERT INTO users (username, email, password)
            VALUES ($1, $2, $3)
            RETURNING id
        `;

        const response = await pgClient.query(insertQuery, [
            username,
            email,
            password
        ]);

        const userId = response.rows[0].id;

        
        const addressInsertQuery = `
            INSERT INTO addresses (city, country, street, pincode, user_id)
            VALUES ($1, $2, $3, $4, $5)
        `;

        await pgClient.query(addressInsertQuery, [
            city,
            country,
            street,
            pincode,
            userId
        ]);

        await pgClient.query("COMMIT");

        res.status(201).json({
            message: "You have signed up successfully",
            userId: userId
        });

    } catch (err) {

        await pgClient.query("ROLLBACK");

        console.error(err);

        res.status(500).json({
            message: "Error while signing up"
        });
    }
});


app.get("/users", async (req, res) => {

    try {
        const response = await pgClient.query(
            "SELECT * FROM users"
        );

        res.json(response.rows);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Error fetching users"
        });
    }
});

main().catch(console.error);
