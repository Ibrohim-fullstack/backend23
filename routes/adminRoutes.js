const express = require("express");
const router = express.Router();
const adminController = require("../controller/adminController");


/**
 * @swagger
 * name: Admin
 * description: Admin management
 */


/**
 * @swagger
 * /api/admin:
 *   post:
 *     tags: [Admin]
 *     summary: Create new admin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: admin created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/admin", adminController.createAdmin);



/**
 * @swagger
 * /api/admin:
 *   get:
 *     tags: [Admin]
 *     summary: Get all admin
 *     responses:
 *       200:
 *         description: List of admin
 *       500:
 *         description: Server Error
 * 
 */
router.get("/admin", adminController.getAdmin);



/**
 * @swagger
 * /api/admin/search:
 *   get:
 *     tags: [Admin]
 *     summary: Search admin by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for admin
 *     responses:
 *       200:
 *         description: List of admin matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/admin/search", adminController.searchAdmin);



/**
 * @swagger
 * /api/admin/{id}:
 *   get:
 *     tags: [Admin]
 *     summary: Get admin by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: admin ID
 *     responses:
 *       200:
 *         description: admin details
 *       404:
 *         description: admin not found
 *       500:
 *         description: Server error
 */
router.get("/admin/:id", adminController.getAdminById);



/**
 * @swagger
 * /api/admin/{id}:
 *   put:
 *     tags: [Admin]
 *     summary: Update admin by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: admin ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: admin updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: admin not found
 *       500:
 *         description: Server error
 */
router.put("/admin/:id", adminController.updateAdmin);



/**
 * @swagger
 * /api/admin/{id}:
 *   delete:
 *     tags: [Admin]
 *     summary: Delete admin by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: admin ID
 *     responses:
 *       204:
 *         description: admin deleted successfully
 *       404:
 *         description: admin not found
 *       500:
 *         description: Server error
 */
router.delete("/admin/:id", adminController.deleteAdmin);



/**
 * @swagger
 * /api/admin/login:
 *   post:
 *     tags: [Admin]
 *     summary: Admin login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               login:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Missing input
 *       401:
 *         description: Incorrect password
 *       404:
 *         description: Admin not found
 *       500:
 *         description: Server error
 */
router.post("/admin/login", adminController.loginAdmin);




module.exports = router;