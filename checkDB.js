import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './model/bookmodel.js';

dotenv.config({ path: './config/config.env' });

const checkImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "bookbazar" });
    const books = await Book.find({});
    console.log(`Found ${books.length} books in DB.`);
    books.forEach(b => {
      console.log(`- ${b.title}: ${b.image?.substring(0, 50)}...`);
    });
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkImages();
