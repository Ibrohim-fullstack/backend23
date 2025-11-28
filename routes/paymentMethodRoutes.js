const express = require("express");
const router = express.Router();
const paymentMethodController = require("../controller/paymentMethodController");


/**
 * @swagger
 * name: Payment_Method
 * description: Payment Method management
 */


/**
 * @swagger
 * /api/paymentMethod:
 *   post:
 *     tags: [Payment_Method]
 *     summary: Create new paymentMethod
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
 *         description: paymentMethod created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/paymentMethod", paymentMethodController.createPaymentMethod);



/**
 * @swagger
 * /api/paymentMethod:
 *   get:
 *     tags: [Payment_Method]
 *     summary: Get all paymentMethod
 *     responses:
 *       200:
 *         description: List of paymentMethod
 *       500:
 *         description: Server Error
 * 
 */
router.get("/paymentMethod", paymentMethodController.getPaymentMethod);



/**
 * @swagger
 * /api/paymentMethod/search:
 *   get:
 *     tags: [Payment_Method]
 *     summary: Search paymentMethod by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for paymentMethod
 *     responses:
 *       200:
 *         description: List of paymentMethod matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/paymentMethod/search", paymentMethodController.searchPaymentMethod);



/**
 * @swagger
 * /api/paymentMethod/{id}:
 *   get:
 *     tags: [Payment_Method]
 *     summary: Get paymentMethod by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: paymentMethod ID
 *     responses:
 *       200:
 *         description: paymentMethod details
 *       404:
 *         description: paymentMethod not found
 *       500:
 *         description: Server error
 */
router.get("/paymentMethod/:id", paymentMethodController.getPaymentMethodById);



/**
 * @swagger
 * /api/paymentMethod/{id}:
 *   put:
 *     tags: [Payment_Method]
 *     summary: Update paymentMethod by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: paymentMethod ID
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
 *         description: paymentMethod updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: paymentMethod not found
 *       500:
 *         description: Server error
 */
router.put("/paymentMethod/:id", paymentMethodController.updatePaymentMethod);



/**
 * @swagger
 * /api/paymentMethod/{id}:
 *   delete:
 *     tags: [Payment_Method]
 *     summary: Delete paymentMethod by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: paymentMethod ID
 *     responses:
 *       204:
 *         description: paymentMethod deleted successfully
 *       404:
 *         description: paymentMethod not found
 *       500:
 *         description: Server error
 */
router.delete("/paymentMethod/:id", paymentMethodController.deletePaymentMethod);



module.exports = router;