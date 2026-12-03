import express from "express";
import auth from "./auth.route.js";
import user from "./user.route.js";
import product from "./product.route.js";
import cart from "./cart.route.js";
import order from "./order.route.js";

const route = express.Router();

route.use("/auth", auth);
route.use("/users", user);
route.use("/products", product);
route.use("/carts", cart);
route.use("/orders", order);

export default route;
