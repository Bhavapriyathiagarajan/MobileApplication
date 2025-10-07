import express from 'express';
import { addbook,listBook } from '../Controllers/bookController.js';

const bookRoute = express.Router()

bookRoute.post("/addbook",addbook);
bookRoute.get("/listbook",listBook);
export default bookRoute;