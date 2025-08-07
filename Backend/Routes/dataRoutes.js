const express = require("express");
const router = express.Router();
const formidableMiddleware=require('express-formidable')

const {
  getData,
  addData,
  updateData,
  deleteData,
  uploadFile,
} = require("../Controllers/dataController");

router.get("/getData", getData);
router.post("/addData", addData);
router.post(
  "/UploadFile",
  formidableMiddleware({
    uploadDir: "./uploads",
    keepExtensions: true,
    multiples: true,
  }),
  uploadFile
);
router.put("/updateData/:id", updateData);

router.delete("/deleteData/:id", deleteData);

module.exports = router;
