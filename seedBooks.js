import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './model/bookmodel.js';

dotenv.config({ path: './config/config.env' });

const books = [
  { title: "Atomic Habits", author: "James Clear", price: "450", category: "Motivation", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500&auto=format&fit=crop" },
  { title: "The Alchemist", author: "Paulo Coelho", price: "350", category: "Fiction", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop" },
  { title: "Something Wicked This Way Comes", author: "Ray Bradbury", price: "499", category: "Fiction", image: "https://images.unsplash.com/photo-1505672678657-cc7037095e60?q=80&w=500&auto=format&fit=crop" },
  { title: "Deep Work", author: "Cal Newport", price: "550", category: "Motivation", image: "https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=500&auto=format&fit=crop" },
  { title: "The Silent Patient", author: "Alex Michaelides", price: "400", category: "Mystery", image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=500&auto=format&fit=crop" },
  { title: "Project Hail Mary", author: "Andy Weir", price: "600", category: "Sci-Fi", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=500&auto=format&fit=crop" },
  { title: "Sapiens", author: "Yuval Noah Harari", price: "480", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1633477189729-9290b3261d0a?q=80&w=500&auto=format&fit=crop" },
  { title: "The Psychology of Money", author: "Morgan Housel", price: "399", category: "Motivation", image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=500&auto=format&fit=crop" },
  { title: "Dune", author: "Frank Herbert", price: "750", category: "Sci-Fi", image: "https://images.unsplash.com/photo-1506466010722-395aa2bef877?q=80&w=500&auto=format&fit=crop" },
  { title: "The Girl On The Train", author: "Paula Hawkins", price: "375", category: "Mystery", image: "https://images.unsplash.com/photo-1474487059207-de310f8982f1?q=80&w=500&auto=format&fit=crop" },
  { title: "Ikigai", author: "Héctor García", price: "420", category: "Motivation", image: "https://images.unsplash.com/photo-1525268771113-32d9e9021a97?q=80&w=500&auto=format&fit=crop" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", price: "599", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?q=80&w=500&auto=format&fit=crop" },
  { title: "Great Expectations", author: "Charles Dickens", price: "299", category: "Fiction", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=500&auto=format&fit=crop" },
  { title: "The Midnight Library", author: "Matt Haig", price: "449", category: "Fiction", image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=500&auto=format&fit=crop" },
  { title: "Educated", author: "Tara Westover", price: "520", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1585868612182-3e2b2414ed81?q=80&w=500&auto=format&fit=crop" },
  { title: "Gone Girl", author: "Gillian Flynn", price: "380", category: "Mystery", image: "https://images.unsplash.com/photo-1474932430478-3a7fb9065ba0?q=80&w=500&auto=format&fit=crop" },
  { title: "Foundation", author: "Isaac Asimov", price: "550", category: "Sci-Fi", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=500&auto=format&fit=crop" },
  { title: "Man's Search for Meaning", author: "Viktor Frankl", price: "250", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=500&auto=format&fit=crop" },
  { title: "The 5 AM Club", author: "Robin Sharma", price: "399", category: "Motivation", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=500&auto=format&fit=crop" },
  { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", price: "599", category: "Fiction", image: "https://images.unsplash.com/photo-1618666012174-83b441c0bc76?q=80&w=500&auto=format&fit=crop" },
  { title: "Half His Age", author: "Jennette McCurdy", price: "450", category: "Non-Fiction", image: "https://images.unsplash.com/photo-1629851722839-e58f001155cc?q=80&w=500&auto=format&fit=crop" },
  { title: "Bhagavad Gita", author: "Vyasa", price: "299", category: "Motivation", image: "https://images.unsplash.com/photo-1606566088265-2ea6ee35a126?q=80&w=500&auto=format&fit=crop" }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "bookbazar"
    });
    console.log("Connected to MongoDB for seeding...");

    // Remove existing books to avoid duplicates and start fresh as requested
    await Book.deleteMany({});
    console.log("Cleared existing books.");

    const booksWithRatings = books.map(book => ({
      ...book,
      rating: parseFloat((Math.random() * (5.0 - 4.0) + 4.0).toFixed(1)),
      reviews: Math.floor(Math.random() * 2000) + 50
    }));

    await Book.insertMany(booksWithRatings);
    console.log(`${books.length} books added successfully!`);

    process.exit();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
