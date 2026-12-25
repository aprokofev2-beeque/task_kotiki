import * as express from "express";
import * as fs from "fs";
import * as path from "path";

const app = express();
app.set("views", path.join(__dirname, "/"));
app.set("view engine", "jade");

const socketPath = "/run/frontend.sock";
const backendUrl = "http://backend:3000";

app.get("/", async (req, res) => {
    const cat_data = await fetch(`${backendUrl}/cat_get`);
    const data = await cat_data.text();

    res.render("index.jade", { title: "KITTY Frontend", cat_url: data });
});

if (fs.existsSync(socketPath)) {
    fs.unlinkSync(socketPath);
}

app.listen(socketPath, () => {
    fs.chmodSync(socketPath, 0o666);
    console.log(`Frontend app listening on ${socketPath}`);
});