import express from "express";
import mysql from "mysql";

const PORT = 3000;
const app = express();

const names = [
  "James Smith",
  "Emma Johnson",
  "William Brown",
  "Olivia Davis",
  "Michael Wilson",
  "Sophia Martinez",
  "Robert Anderson",
  "Isabella Taylor",
  "David Thomas",
  "Mia Garcia",
  "Joseph Miller",
  "Charlotte Robinson",
  "Daniel Rodriguez",
  "Amelia Jackson",
  "Christopher White",
  "Harper Lewis",
  "Matthew Harris",
  "Evelyn Clark",
  "Andrew Young",
  "Abigail Hall"
];

const config = {
  host: "db",
  user: "root",
  password: "root",
  database: "nodedb"
};

function getRandomFromArray(array) {
  return array[Math.floor(Math.random() * array.length)];
}

const conn = mysql.createConnection(config);

app.get("/", (req, res) => {
  const name = getRandomFromArray(names);
  const sql1 = `INSERT INTO people(name) values ('${name}')`;
  conn.query(sql1);

  const sql2 = "SELECT name FROM people ORDER BY id ASC";
  conn.query(sql2, (err, results) => {
    console.log("🦜 err", err);
    console.log("🦆 results", results);

    const html = `
      <h1>Full Cycle Rocks!</h1>
      <ul>
      ${results?.map((row) => `<li>${row.name}</li>`).join("")}
      </ul>
      `;
    res.send(html);
  });
});

app.get("/clear", (req, res) => {
  const sql1 = `DELETE FROM people`;
  conn.query(sql1);
  res.send("Deleted all people");
});

app.listen(PORT, () => {
  console.log(`Servidor ouvindo na porta: ${PORT}`);
});
