import express from "express";
import { students } from "./static.js";
import { Product } from "./product.model.js";

const router = express.Router();

/* ======================================================
   QUESTION 1 – STUDENT CRUD USING STATIC ARRAY
====================================================== */

router.post("/students", (req, res) => {
  const { name, age, course } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

router.get("/students", (req, res) => {
  res.json(students);
});

router.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student)
    return res.status(404).json({ message: "Student Not Found" });

  res.json(student);
});

router.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student)
    return res.status(404).json({ message: "Student Not Found" });

  student.name = req.body.name;
  student.age = req.body.age;
  student.course = req.body.course;

  res.json(student);
});

router.delete("/students/:id", (req, res) => {
  const index = students.findIndex(s => s.id == req.params.id);
  if (index === -1)
    return res.status(404).json({ message: "Student Not Found" });

  students.splice(index, 1);
  res.json({ message: "Deleted Successfully" });
});


/* ======================================================
   QUESTION 2 – LOGGING + VALIDATION MIDDLEWARE
====================================================== */

router.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

router.post("/validate", (req, res, next) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Invalid Input" });
  }

  next();
}, (req, res) => {
  res.json({ message: "Valid Data Received" });
});


/* ======================================================
   QUESTION 3 – COOKIE VISIT COUNTER
====================================================== */

router.get("/visit", (req, res) => {
  let count = req.cookies.visitCount;

  if (!count) {
    count = 1;
  } else {
    count = parseInt(count) + 1;
  }

  res.cookie("visitCount", count);
  res.json({ message: `You have visited this page ${count} times` });
});

router.get("/reset", (req, res) => {
  res.clearCookie("visitCount");
  res.json({ message: "Visit count reset" });
});


/* ======================================================
   QUESTION 4 – ROLE BASED ACCESS CONTROL
====================================================== */

let currentUser = null;

router.post("/login", (req, res) => {
  const { role } = req.body; // admin or client
  if (!role) {
    return res.status(400).json({ message: "Role required" });
  }

  currentUser = role;
  res.json({ message: `${role} LoggedIn` });
});

router.get("/dashboard", (req, res) => {
  if (!currentUser)
    return res.status(401).json({ message: "Not Logged In" });

  res.json({ message: `Welcome ${currentUser}` });
});

router.get("/logout", (req, res) => {
  currentUser = null;
  res.json({ message: "Logged Out Successfully" });
});


/* ======================================================
   QUESTION 5 – MONGODB CRUD FOR PRODUCTS
====================================================== */

// Get All Products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create Product
router.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Product
router.put("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!product)
      return res.status(404).json({ message: "Product Not Found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Product
router.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product Not Found" });

    res.json({ message: "Product Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;