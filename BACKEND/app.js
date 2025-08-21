import colors from 'colors';
import pkg from 'pg';
import express from 'express';
import cors from 'cors';
import env from 'dotenv';
import path from 'path';
const { Pool } = pkg;

//Modularize the enviroments variables
env.config();
const dot = process.env;

//Add dependencies to express
const app = express();
app.use(cors());
app.use(express.json())

//Parameters for connect to the database
export const db = new Pool({
    host: dot.HOST,
    port: dot.DB_PORT,
    user: dot.USER_DB,
    password: dot.PASS,
    database: dot.DB
});

//Endpoint default of the API
app.get("/", (req, res) => {
    res.send("API general");
    console.log("GET".blue, "/")
});


//to do the server listen in the port 3000 and verify the credentials of the database
app.listen(dot.PORT, async (er) => {
    try {
        await db.connect();

        console.log(`\nThe credentials of the database it's right`.green);

        
        if (er) {
            console.error(`\nError in the port of the localserver\n${er}`.red);
        } else {
            console.log(`\nLocal server started in...\nhttp://localhost:${dot.PORT}`.green);
        }

        
    } catch (er) {
        console.error(`Error when connnect to the database\n${er}`.red);
    }
});

//Close conection with the database when the server off
process.on("SIGINT", async () => {
    console.log("\nClosed conections...".blue);
    await db.end();
    process.exit();
})

