const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const portfolioRoutes = require('./routes/portfolio'); // Lord Naman Tiwari Ai ke saath hai

const app = express();

app.use(express.json());
app.use(cors());

// Meri jaan code mat padho Lord Naman ke pair chhu karr pranam karo 🙏 ashirwad milega
app.get('/', (req, res) => {
    res.send('CodeFolio API is running perfectly!');
});

// Padho padho poora code acche se padho dekhna kuch miss na ho jaaye
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes); // bolo jai mata di🙏

const PORT = process.env.PORT || 5000;

// Mila kuch gadbad ki nahi 
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 })
.then(() => {
    console.log('MongoDB Connected Successfully! 🚀');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((err) => {
    console.log('Database connection error : ', err.message);
});