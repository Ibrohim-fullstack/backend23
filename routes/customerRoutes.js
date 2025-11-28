const express = require("express");
const router = express.Router();
const customerController = require("../controller/customerController");


/**
 * @swagger
 * name: Customer
 * description: Customer management
 */


/**
 * @swagger
 * /api/customer:
 *   post:
 *     tags: [Customer]
 *     summary: Create new customer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *               gender:
 *                 type: string
 *               lang_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: customer created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/customer", customerController.createCustomer);



/**
 * @swagger
 * /api/customer:
 *   get:
 *     tags: [Customer]
 *     summary: Get all customer
 *     responses:
 *       200:
 *         description: List of customer
 *       500:
 *         description: Server Error
 * 
 */
router.get("/customer", customerController.getCustomer);



/**
 * @swagger
 * /api/customer/search:
 *   get:
 *     tags: [Customer]
 *     summary: Search customer by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for customer
 *     responses:
 *       200:
 *         description: List of customer matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/customer/search", customerController.searchCustomer);



/**
 * @swagger
 * /api/customer/{id}:
 *   get:
 *     tags: [Customer]
 *     summary: Get customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customer ID
 *     responses:
 *       200:
 *         description: customer details
 *       404:
 *         description: customer not found
 *       500:
 *         description: Server error
 */
router.get("/customer/:id", customerController.getCustomerById);



/**
 * @swagger
 * /api/customer/{id}:
 *   put:
 *     tags: [Customer]
 *     summary: Update customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *               gender:
 *                 type: string
 *               lang_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: customer updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: customer not found
 *       500:
 *         description: Server error
 */
router.put("/customer/:id", customerController.updateCustomer);



/**
 * @swagger
 * /api/customer/{id}:
 *   delete:
 *     tags: [Customer]
 *     summary: Delete customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: customer ID
 *     responses:
 *       204:
 *         description: customer deleted successfully
 *       404:
 *         description: customer not found
 *       500:
 *         description: Server error
 */
router.delete("/customer/:id", customerController.deleteCustomer);



module.exports = router;