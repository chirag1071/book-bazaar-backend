import Book from "../model/bookmodel.js";



export const addBook = async (req, res) => {
  try {

    const { title, author, price, category, subcategory } = req.body;
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);

  
    if (!title || !author || !price || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    
    const book = await Book.create({
      title,
      author,
      price,
      category,
      subcategory: subcategory || "",
      image: req.file.filename,
    });

  
    res.status(201).json({
      message: "Book added successfully",
      book,
    });
  } catch (error) {
    console.error("Error in addBook:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
};


export const getAllBooks = async (req , res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1})
        res.status(200).json({ books });
    } catch (error) {
        console.log("Error in GET ALL BOOKS" , error);
        res.status(500).json({ message: "Server Error" });
        
    }
}

// GET SINGLE BOOK 
export const getBook = async (req , res ) => {
    try {
        const book = await Book.findById(req.params.id);

        if(!book){
            return res.status(404).json({ message: "Book Not Found"});
        }

         res.status(200).json({ book });
    } catch (error) {
        console.log("Error in GET  BOOKS" , error);
        res.status(500).json({ message: "Server Error" });
    }
}

// UPDATE BOOK 

 export const updateBook = async (req , res) => {
    try {
        const { title , author , price , category, subcategory } = req.body;
        let image = req.file ? req.file.filename : req.body.image;

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { title , author , price , category , subcategory, image },
            { new: true}
        );

        res.status(200).json({ message: "Book Updated" , book });
    } catch (error) {
        console.log("Error in UPDATE BOOK " ,error);
        res.status(500).json({ message: "Server Error"}); 
    }
 };

 // DELETE BOOK 

 export const deleteBook = async (req , res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if(!book){
            return res.status(404).json({ message: "Book Not Found" });
        }

        res.status(200).json({ message: "Book Deleted Succesfully"});
    } catch (error) {
        console.log("Error in DELETE BOOK " , error);
        res.status(500).json({message: "Server Error"});     
    }
 };
