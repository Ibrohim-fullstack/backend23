const express = require("express");
const router = express.Router();
const cartController = require("../controller/cartController");


/**
 * @swagger
 * name: Cart
 * description: Cart management
 */


/**
 * @swagger
 * /api/cart:
 *   post:
 *     tags: [Cart]
 *     summary: Create new cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               createdAt:
 *                 type: string
 *               finishedAt:
 *                 type: string
 *               customer_id:
 *                 type: number
 *               ticket_status_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: cart created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/cart", cartController.createCart);



/**
 * @swagger
 * /api/cart:
 *   get:
 *     tags: [Cart]
 *     summary: Get all cart
 *     responses:
 *       200:
 *         description: List of cart
 *       500:
 *         description: Server Error
 * 
 */
router.get("/cart", cartController.getCart);



/**
 * @swagger
 * /api/cart/search:
 *   get:
 *     tags: [Cart]
 *     summary: Search cart by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for cart
 *     responses:
 *       200:
 *         description: List of cart matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/cart/search", cartController.searchCart);



/**
 * @swagger
 * /api/cart/{id}:
 *   get:
 *     tags: [Cart]
 *     summary: Get cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: cart ID
 *     responses:
 *       200:
 *         description: cart details
 *       404:
 *         description: cart not found
 *       500:
 *         description: Server error
 */
router.get("/cart/:id", cartController.getCartById);



/**
 * @swagger
 * /api/cart/{id}:
 *   put:
 *     tags: [Cart]
 *     summary: Update cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: cart ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               createdAt:
 *                 type: string
 *               finishedAt:
 *                 type: string
 *               customer_id:
 *                 type: number
 *               ticket_status_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: cart updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: cart not found
 *       500:
 *         description: Server error
 */
router.put("/cart/:id", cartController.updateCart);



/**
 * @swagger
 * /api/cart/{id}:
 *   delete:
 *     tags: [Cart]
 *     summary: Delete cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: cart ID
 *     responses:
 *       204:
 *         description: cart deleted successfully
 *       404:
 *         description: cart not found
 *       500:
 *         description: Server error
 */
router.delete("/cart/:id", cartController.deleteCart);



module.exports = router;