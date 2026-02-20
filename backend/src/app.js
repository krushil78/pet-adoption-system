const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/auth.routes');
const petRoutes = require('./routes/pet.routes');
const adoptionRoutes = require('./routes/adoption.routes');

const errorMiddleare = require('./middleware/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/auth', authRoutes);
app.use('/api/pets', petRoutes);
app.use('/api/adoptions', adoptionRoutes);


app.get('/', (req, res) => {
    res.json({message:'pet adoption API is running'});
});

app.use(errorMiddleare);
module.exports = app;