const express = require("express");
const router = express.Router();
const customerAddressController = require("../controller/customerAddressController");


/**
 * @swagger
 * name: Customer_Address
 * description: Customer Address management
 */


/**
 * @swagger
 * /api/customerAddress:
 *   post:
 *     tags: [Customer_Address]
 *     summary: Create new customerAddress
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: number
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *               customer_id:
 *                 type: number
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: customerAddress created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/customerAddress", customerAddressController.createCustomerAddress);



/**
 * @swagger
 * /api/customerAddress:
 *   get:
 *     tags: [Customer_Address]
 *     summary: Get all customerAddress
 *     responses:
 *       200:
 *         description: List of customerAddress
 *       500:
 *         description: Server Error
 * 
 */
router.get("/customerAddress", customerAddressController.getCustomerAddress);



/**
 * @swagger
 * /api/customerAddress/search:
 *   get:
 *     tags: [Customer_Address]
 *     summary: Search customerAddress by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for customerAddress
 *     responses:
 *       200:
 *         description: List of customerAddress matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/customerAddress/search", customerAddressController.searchCustomerAddress);



/**
 * @swagger
 * /api/customerAddress/{id}:
 *   get:
 *     tags: [Customer_Address]
 *     summary: Get customerAddress by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customer ID
 *     responses:
 *       200:
 *         description: customerAddress details
 *       404:
 *         description: customerAddress not found
 *       500:
 *         description: Server error
 */
router.get("/customerAddress/:id", customerAddressController.getCustomerAddressById);



/**
 * @swagger
 * /api/customerAddress/{id}:
 *   put:
 *     tags: [Customer_Address]
 *     summary: Update customerAddress by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerAddress ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: number
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *               customer_id:
 *                 type: number
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: customerAddress updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: customerAddress not found
 *       500:
 *         description: Server error
 */
router.put("/customerAddress/:id", customerAddressController.updateCustomerAddress);



/**
 * @swagger
 * /api/customerAddress/{id}:
 *   delete:
 *     tags: [Customer_Address]
 *     summary: Delete customerAddress by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customerAddress ID
 *     responses:
 *       204:
 *         description: customerAddress deleted successfully
 *       404:
 *         description: customerAddress not found
 *       500:
 *         description: Server error
 */
router.delete("/customerAddress/:id", customerAddressController.deleteCustomerAddress);



module.exports = router;