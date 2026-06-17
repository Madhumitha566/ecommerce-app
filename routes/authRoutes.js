import express from 'express';
import { signup, login,adminLogin} from '../controllers/authController.js';


const router = express.Router();


router.post('/register', signup);
router.post('/login', login);
router.post('/admin',adminLogin)


export default router;