const express=require('express')
const cors=require('cors')
const dataRoutes=require('./Routes/dataRoutes')
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());



app.use('/api/',dataRoutes);

module.exports=app;