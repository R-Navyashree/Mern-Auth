import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import mongoose, { connect } from 'mongoose';
import dotenv from 'dotenv';
import { connectDb } from './Database/connectDb.js';
import { router as authRoutes } from './routes/auth.route.js';
import cookieParser from 'cookie-parser';

dotenv.config();
const app=express();

const port=process.env.port || 5000;
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cookieParser());

app.use('/api/auth',authRoutes);

app.listen(port,()=>
{   connectDb();
    console.log(`server running on port ${port}`)
}
);

