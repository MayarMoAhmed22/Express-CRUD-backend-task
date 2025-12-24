const express = require("express");
const fs = require("fs");
const Users = JSON.parse(fs.readFileSync("./users.json", "utf-8"));
const app = express();

app.use(express.json());

app.post("/add-new-user", (req, res) => {
  let { name, email, age } = req.body;
  let userExist = Users.find((user) => user.email == email);
  if (userExist) {
    res.json({ message: "email already exist" });
    return;
  } else {
    const id = Users.length + 1;
    Users.push({ id, name, email, age });
    fs.writeFileSync("./Users.json", JSON.stringify(Users));
    res.json({ message: "user added", Users });
    return;
  }
});
app.patch("/update-user-by-id/:userId", (req, res) => {
  let { userId } = req.params;
  const userIndex = Users.findIndex((user) => user.id == userId);
  if (userIndex == -1) {
    return res.json({ message: "user not found" });
  }
  let { name, age, email } = req.body;
  if (name) Users[userIndex].name = name;
  if (age) Users[userIndex].age = age;
  if (email) Users[userIndex].email = email;

  fs.writeFileSync("./Users.json", JSON.stringify(Users));
  res.json({ message: "user updated", Users });
});
app.delete("/delete-user-by-id/:userId", (req, res) => {
  let { userId } = req.params;
  let userInd = Users.find((user) => user.id == userId);
  if (userId == -1) {
    return res.json({ message: "user not found" });
  }
  Users.splice(userInd, 1);
  fs.writeFileSync("./Users.json", JSON.stringify(Users));
  res.json({ message: "user deleted successfully" });
});
app.get("/get-user-by-name", (req, res) => {
  let { name } = req.query;
  console.log(name);
  let userName = Users.find((user) => user.name == name);
  if (userName) {
    res.json({ message: "user founded", userName });
    return;
  } else {
    res.json({ message: "not found" });
  }
});
app.get("/get-all-users", (req, res) => {
  res.json({ message: "users", Users });
});
app.get("/get-min-age", (req, res) => {
  let { age } = req.query;
  let userAge = Users.filter((nameAge) => nameAge.age > age);
  if (userAge.length === 0) {
    res.json({ message: "not found" });
  }
  res.json({ message: "users", userAge });
});
app.get("/get-user-by-id/:userid", (req, res) => {
  let { userid } = req.params;
  let userId = Users.find((user) => user.id == userid);
  res.json({ message: "user", userId });
});
app.listen("3000", () => {
  console.log("the server is running");
});
