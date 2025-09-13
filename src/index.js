import express from 'express';
import {PORT} from './confi.js';
import router from './routes/user.routes.js'
import morgan from 'morgan';

const app = express()

app.use(morgan('dev'));

app.use(express.json());

app.use(router);

app.listen(PORT);

console.log('Server running on port ', PORT);