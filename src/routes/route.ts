import express from "express";
import middleware from "../middlewares/auth.middleware.js";
import auth from "./auth.route.js";
import cart from "./cart.route.js";
import order from "./order.route.js";
import product from "./product.route.js";
import user from "./user.route.js";
import paymentGateway from "./payment-gateway.route.js";

const route = express.Router();

route.use("/auth", auth);
route.use("/payment-gateway", paymentGateway);
route.use("/users", middleware.authenticateMiddleware, user);
route.use("/products", middleware.authenticateMiddleware, product);
route.use("/carts", middleware.authenticateMiddleware, cart);
route.use("/orders", middleware.authenticateMiddleware, order);

export default route;
