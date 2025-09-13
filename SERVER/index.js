import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import router from './routes/reg_route.js';
import adminRouter from './routes/admin.Route.js';
import cors from 'cors';
import bcrypt from 'bcrypt';
import User from './models/reg_model.js';
import bookRouter from './routes/book.route.js';
import favroute from './routes/fav.Route.js'
import visitorRoutes from './routes/visitor.routes.js';
import authRoutes from './routes/auth.route.js';
dotenv.config();
const app = express()
app.use(express.json());
app.use(cors());

app.post('/create-admin', async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ message: 'Already exists' });
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const user = new User({
        name,
        email,
        password: hashedPassword,
        role: 'admin',
      });
  
      await user.save();
      res.json({ message: 'Super admin created' });
    } catch (err) {
      console.error('Error in /create-admin:', err);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  });

app.use('/api',router)
app.use('/api/admin',adminRouter)
app.use('/api/book',bookRouter)
app.use("/api/favorites",favroute);
app.use('/api/visitors', visitorRoutes);
app.use('/api/auth', authRoutes);


const port = process.env.PORT
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("DB connected"))
    .catch((error) => console.error("DB connection failed:", error));
app.listen(port,()=> console.log(`server is running on ${port}`))