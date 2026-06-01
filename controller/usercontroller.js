import bcrypt from "bcrypt";
import User from "../model/usermodel.js";





export const register = async (req , res) => {
    try {
        const {name , email , password} = req.body;
        if(!name || !email ||!password){
            return res.status(201).json({ message: "Please all field required"})
        }

        const exitsuser = await User.findOne({ email })
        if(exitsuser){
            return res.status(201).json({ message: "user all ready exits "})
        };

        const hashPassword = await bcrypt.hash(password , 10)
        const user = User ({ name , email , password: hashPassword})


        await user.save();

        return res.status(201).json({ message: "User Register  Succesfully " , user})
    } catch (error) {
        console.log("While error in code" , error);
    }
}



export const login = async(req , res) => {

    try {
        const { email , password} = req.body;

        const user = await User.findOne({ email }).select("+password")

        if(!user){
            return res.status(201).json({ message: "User Not Found"})
        }

        const isMatch = await bcrypt.compare(password , user.password)
        if(!isMatch){
            return res.status(201).json({ message: "Invalid Password"})
        }


        const token = user.genratewebtoken();
            res.status(200).json({ message: "Login Succesfully" , token ,
                 user: {
                        id: user._id,
                        _id: user._id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
            }});
          

    } catch (error) {
     console.log(error);
     res.status(500).json({ message: "Server Error"})
    }
};




export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error while getting users",
      error: error.message,
    });
  }
};


export const getUsers = async (req, res) => {
  try {

    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message
    });
  }
};


export const deleteUser = async (req, res) => {
  try {

    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting user",
      error: error.message
    });
  }
};



export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // FINAL FIXED LINE
    const imageUrl = user.image
      ? `http://localhost:5000/upload/${user.image}`
      : null;

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      image: imageUrl
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};






export const UpdateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (req.body.email && req.body.email !== user.email) {
      const emailExists = await User.findOne({ email: req.body.email });

      if (emailExists) {
        return res.status(400).json({ message: "Email already exists" });
      }

      user.email = req.body.email;
    }

    user.name = req.body.name || user.name;

    if (req.file) {
      user.image = req.file.filename;
    }

    await user.save();

    res.json({
      message: "Profile updated",
      user,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




export const changePassword = async (req , res) => {
   try {
       const user = req.user;
       const { oldPassword , newPassword } = req.body;

       const isMatch = await bcrypt.compare(oldPassword , user.password);

       if(!isMatch){
          return res.status(400).json({ message: " Old  Password is incorrct "})
       }

       user.password = await bcrypt.hash(newPassword, 10);
       await user.save();

       res.status(200).json({ message: "Password Updated Succesfully" });
   } catch (error) {
      res.status(500).json({ message: error.message});
   }
}