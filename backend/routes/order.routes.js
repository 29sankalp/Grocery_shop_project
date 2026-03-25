import express from 'express'
import {authUser} from "../middleware/authUser.js"
import { getUserOrders, placeOrderCOD } from '../controllers/order.controller.js';
import {authSeller} from "../middleware/authSeller.js"


const router = express.Router()


router.post("/cod",authUser,placeOrderCOD);
router.get("/user",authUser, getUserOrders)
router.get("/seller",authSeller, getUserOrders)

export default router; 