const express = require("express");
const router = express.Router();
const cartItemController = require("../controller/cartItemController");


/**
 * @swagger
 * name: Cart_Item
 * description: Cart Item management
 */


/**
 * @swagger
 * /api/cartItem:
 *   post:
 *     tags: [Cart_Item]
 *     summary: Create new cartItem
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: number
 *               cart_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: cartItem created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/cartItem", cartItemController.createCartItem);



/**
 * @swagger
 * /api/cartItem:
 *   get:
 *     tags: [Cart_Item]
 *     summary: Get all cartItem
 *     responses:
 *       200:
 *         description: List of cartItem
 *       500:
 *         description: Server Error
 * 
 */
router.get("/cartItem", cartItemController.getCartItem);



/**
 * @swagger
 * /api/cartItem/{id}:
 *   get:
 *     tags: [Cart_Item]
 *     summary: Get cartItem by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: cartItem ID
 *     responses:
 *       200:
 *         description: cartItem details
 *       404:
 *         description: cartItem not found
 *       500:
 *         description: Server error
 */
router.get("/cartItem/:id", cartItemController.getCartItemById);



/**
 * @swagger
 * /api/cartItem/{id}:
 *   put:
 *     tags: [Cart_Item]
 *     summary: Update cartItem by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: cartItem ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: number
 *               cart_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: cartItem updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: cartItem not found
 *       500:
 *         description: Server error
 */
router.put("/cartItem/:id", cartItemController.updateCartItem);



/**
 * @swagger
 * /api/cartItem/{id}:
 *   delete:
 *     tags: [Cart_Item]
 *     summary: Delete cartItem by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: cartItem ID
 *     responses:
 *       204:
 *         description: cartItem deleted successfully
 *       404:
 *         description: cartItem not found
 *       500:
 *         description: Server error
 */
router.delete("/cartItem/:id", cartItemController.deleteCartItem);



module.exports = router;