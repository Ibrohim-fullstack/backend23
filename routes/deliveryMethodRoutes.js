const express = require("express");
const router = express.Router();
const deliveryMethodController = require("../controller/deliveryMethodController");


/**
 * @swagger
 * name: Delivery_Method
 * description: Delivery Method management
 */


/**
 * @swagger
 * /api/deliveryMethod:
 *   post:
 *     tags: [Delivery_Method]
 *     summary: Create new deliveryMethod
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: deliveryMethod created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/deliveryMethod", deliveryMethodController.createDeliveryMethod);



/**
 * @swagger
 * /api/deliveryMethod:
 *   get:
 *     tags: [Delivery_Method]
 *     summary: Get all deliveryMethod
 *     responses:
 *       200:
 *         description: List of deliveryMethod
 *       500:
 *         description: Server Error
 * 
 */
router.get("/deliveryMethod", deliveryMethodController.getDeliveryMethod);



/**
 * @swagger
 * /api/deliveryMethod/search:
 *   get:
 *     tags: [Delivery_Method]
 *     summary: Search deliveryMethod by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for deliveryMethod
 *     responses:
 *       200:
 *         description: List of deliveryMethod matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/deliveryMethod/search", deliveryMethodController.searchDeliveryMethod);



/**
 * @swagger
 * /api/deliveryMethod/{id}:
 *   get:
 *     tags: [Delivery_Method]
 *     summary: Get deliveryMethod by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: deliveryMethod ID
 *     responses:
 *       200:
 *         description: deliveryMethod details
 *       404:
 *         description: deliveryMethod not found
 *       500:
 *         description: Server error
 */
router.get("/deliveryMethod/:id", deliveryMethodController.getDeliveryMethodById);



/**
 * @swagger
 * /api/deliveryMethod/{id}:
 *   put:
 *     tags: [Delivery_Method]
 *     summary: Update deliveryMethod by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: deliveryMethod ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: deliveryMethod updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: deliveryMethod not found
 *       500:
 *         description: Server error
 */
router.put("/deliveryMethod/:id", deliveryMethodController.updateDeliveryMethod);



/**
 * @swagger
 * /api/deliveryMethod/{id}:
 *   delete:
 *     tags: [Delivery_Method]
 *     summary: Delete deliveryMethod by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: deliveryMethod ID
 *     responses:
 *       204:
 *         description: deliveryMethod deleted successfully
 *       404:
 *         description: deliveryMethod not found
 *       500:
 *         description: Server error
 */
router.delete("/deliveryMethod/:id", deliveryMethodController.deleteDeliveryMethod);



module.exports = router;