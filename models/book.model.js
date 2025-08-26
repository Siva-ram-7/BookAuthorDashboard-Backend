const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter a title"],
    },
    genre: {
      type: String,
      required: [true, "Please enter a genre"],
    },
    price: {
      type: Number,
      required: [true, "Please enter a price"],
      min: [0, "Price cannot be negative"],
    },
    description: {
      type: String,
      default: "",
    },
    keywords: {
      type: [String],
      default: [],
    },
    coverUrl: {
      type: String,
      default: "",
    },
    pdfUrl: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["process" , "published" , "Acheived"], 
      default: "draft",
    },
    userId: {
      type:mongoose.Types.ObjectId,ref:'User'
    },
  },
  { timestamps: true }
);


const Book = mongoose.model("Book",bookSchema)
module.exports = Book