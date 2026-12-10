// Experiment 09: Interactive Node.js MongoDB CRUD using readline
const { MongoClient } = require("mongodb");
const readline = require("readline");

const client = new MongoClient("mongodb://localhost:27017");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function closeProgram() {
  rl.close();
  client.close();
}

client
  .connect()
  .then(() => {
    console.log("Connected to MongoDB");
    const db = client.db("testDB");
    const users = db.collection("users");

    rl.question("\nChoose operation: C = Create, R = Read, U = Update, D = Delete: ", (choice) => {
      const op = choice.toUpperCase();

      if (op === "C") {
        rl.question("Enter name: ", (name) => {
          rl.question("Enter age: ", (age) => {
            users.insertOne({ name, age: Number(age) }).then(() => {
              console.log("User created");
              closeProgram();
            });
          });
        });
      } else if (op === "R") {
        users.find().toArray().then((list) => {
          console.log("\nUsers:", list);
          closeProgram();
        });
      } else if (op === "U") {
        rl.question("Enter user name: ", (name) => {
          rl.question("Enter new age: ", (age) => {
            users.updateOne({ name }, { $set: { age: Number(age) } }).then(() => {
              console.log("User updated");
              closeProgram();
            });
          });
        });
      } else if (op === "D") {
        rl.question("Enter user name: ", (name) => {
          users.deleteOne({ name }).then(() => {
            console.log("User deleted");
            closeProgram();
          });
        });
      } else {
        console.log("Invalid choice");
        closeProgram();
      }
    });
  })
  .catch((error) => console.log("Error:", error));
