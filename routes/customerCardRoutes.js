const express = require("express");
const router = express.Router();
const customerCardController = require("../controller/customerCardController");


/**
 * @swagger
 * name: Customer_Card
 * description: Customer Card management
 */


/**
 * @swagger
 * /api/customerCard:
 *   post:
 *     tags: [Customer_Card]
 *     summary: Create new customerCard
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *               customer_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: customerCard created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/customerCard", customerCardController.createCustomerCard);



/**
 * @swagger
 * /api/customerCard:
 *   get:
 *     tags: [Customer_Card]
 *     summary: Get all customerCard
 *     responses:
 *       200:
 *         description: List of customerCard
 *       500:
 *         description: Server Error
 * 
 */
router.get("/customerCard", customerCardController.getCustomerCard);



/**
 * @swagger
 * /api/customerCard/search:
 *   get:
 *     tags: [Customer_Card]
 *     summary: Search customerCard by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for customerCard
 *     responses:
 *       200:
 *         description: List of customerCard matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/customerCard/search", customerCardController.searchCustomerCard);



/**
 * @swagger
 * /api/customerCard/{id}:
 *   get:
 *     tags: [Customer_Card]
 *     summary: Get customerCard by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerCard ID
 *     responses:
 *       200:
 *         description: customerCard details
 *       404:
 *         description: customerCard not found
 *       500:
 *         description: Server error
 */
router.get("/customerCard/:id", customerCardController.getCustomerCardById);



/**
 * @swagger
 * /api/customerCard/{id}:
 *   put:
 *     tags: [Customer_Card]
 *     summary: Update customerCard by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerCard ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *               customer_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: customerCard updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: customerCard not found
 *       500:
 *         description: Server error
 */
router.put("/customerCard/:id", customerCardController.updateCustomerCard);



/**
 * @swagger
 * /api/customerCard/{id}:
 *   delete:
 *     tags: [Customer_Card]
 *     summary: Delete customerCard by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerCard ID
 *     responses:
 *       204:
 *         description: customerCard deleted successfully
 *       404:
 *         description: customerCard not found
 *       500:
 *         description: Server error
 */
router.delete("/customerCard/:id", customerCardController.deleteCustomerCard);



module.exports = router;