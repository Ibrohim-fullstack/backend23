const express = require("express");
const router = express.Router();
const humanCategoryController = require("../controller/humanCategoryController");


/**
 * @swagger
 * name: Human_Category
 * description: Human Category management
 */


/**
 * @swagger
 * /api/humanCategory:
 *   post:
 *     tags: [Human_Category]
 *     summary: Create new humanCategory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: number
 *               finish_age:
 *                 type: number
 *               gender:
 *                 type: string
 *     responses:
 *       201:
 *         description: humanCategory created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/humanCategory", humanCategoryController.createHumanCategory);



/**
 * @swagger
 * /api/humanCategory:
 *   get:
 *     tags: [Human_Category]
 *     summary: Get all humanCategory
 *     responses:
 *       200:
 *         description: List of humanCategory
 *       500:
 *         description: Server Error
 * 
 */
router.get("/humanCategory", humanCategoryController.getHumanCategory);



/**
 * @swagger
 * /api/humanCategory/search:
 *   get:
 *     tags: [Human_Category]
 *     summary: Search humanCategory by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for humanCategory
 *     responses:
 *       200:
 *         description: List of humanCategory matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/humanCategory/search", humanCategoryController.searchHumanCategory);



/**
 * @swagger
 * /api/humanCategory/{id}:
 *   get:
 *     tags: [Human_Category]
 *     summary: Get humanCategory by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: humanCategory ID
 *     responses:
 *       200:
 *         description: humanCategory details
 *       404:
 *         description: humanCategory not found
 *       500:
 *         description: Server error
 */
router.get("/humanCategory/:id", humanCategoryController.getHumanCategoryById);



/**
 * @swagger
 * /api/humanCategory/{id}:
 *   put:
 *     tags: [Human_Category]
 *     summary: Update humanCategory by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: humanCategory ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: number
 *               finish_age:
 *                 type: number
 *               gender:
 *                 type: string
 *     responses:
 *       200:
 *         description: humanCategory updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: humanCategory not found
 *       500:
 *         description: Server error
 */
router.put("/humanCategory/:id", humanCategoryController.updateHumanCategory);



/**
 * @swagger
 * /api/humanCategory/{id}:
 *   delete:
 *     tags: [Human_Category]
 *     summary: Delete humanCategory by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: humanCategory ID
 *     responses:
 *       204:
 *         description: humanCategory deleted successfully
 *       404:
 *         description: humanCategory not found
 *       500:
 *         description: Server error
 */
router.delete("/humanCategory/:id", humanCategoryController.deleteHumanCategory);



module.exports = router;