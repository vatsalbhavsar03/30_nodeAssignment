const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

//MongoDB Connection

mongoose.connect('mongodb://localhost:27017/db1')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Middleware
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static('public'));

// Routes
app.use('/', studentRoutes);

app.listen(3000, () => console.log('Server running on port http://localhost:3000'));