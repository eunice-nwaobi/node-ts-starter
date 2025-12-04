import express, { Request, Response } from "express";
require("dotenv").config();
const cors = require("cors");
const app = express();

app.use(cors());
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.listen(PORT, ()=>{
  console.log(`Server is runnning on http://localhost:${PORT}`);
})

// create API
// GET, POST, PUT, PATCH, DELETE
app.get("/customers", (req: Request, res: Response)=>{
  const customers = [
    { name: "John Doe", email: "john.doe@example.com", phone: "+1234567890"},
    { name: "Joel Smith", email: "joel.smith@example.com", phone: "+0987654321"},
    { name: "Muke John", email: "john.muke@example.com", phone: "+09876000321"}
  ];

  return res.status(201).json(customers);
  // 200 == success; 201 == created; 400 == bad request/input;
  // 401 == unauthorized for authentication failures; 403 forbidden for auth failures;
  // 404 == not found when resource not found; 500 == internal server error for unexpected server errors;
})
