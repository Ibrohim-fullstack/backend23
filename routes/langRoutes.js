const express = require("express");
const router = express.Router();
const langController = require("../controller/langController");


/**
 * @swagger
 * name: Lang
 * description: Lang management
 */


/**
 * @swagger
 * /api/lang:
 *   post:
 *     tags: [Lang]
 *     summary: Create new Lang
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
 *         description: Lang created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/lang", langController.createLang);



/**
 * @swagger
 * /api/lang:
 *   get:
 *     tags: [Lang]
 *     summary: Get all Lang
 *     responses:
 *       200:
 *         description: List of Lang
 *       500:
 *         description: Server Error
 * 
 */
router.get("/lang", langController.getLang);



/**
 * @swagger
 * /api/lang/search:
 *   get:
 *     tags: [Lang]
 *     summary: Search Lang by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Lang
 *     responses:
 *       200:
 *         description: List of Lang matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/lang/search", langController.searchLang);



/**
 * @swagger
 * /api/lang/{id}:
 *   get:
 *     tags: [Lang]
 *     summary: Get Lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang ID
 *     responses:
 *       200:
 *         description: Lang details
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Server error
 */
router.get("/lang/:id", langController.getLangById);



/**
 * @swagger
 * /api/lang/{id}:
 *   put:
 *     tags: [Lang]
 *     summary: Update Lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang ID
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
 *         description: Lang updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Server error
 */
router.put("/lang/:id", langController.updateLang);



/**
 * @swagger
 * /api/lang/{id}:
 *   delete:
 *     tags: [Lang]
 *     summary: Delete Lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang ID
 *     responses:
 *       204:
 *         description: Lang deleted successfully
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Server error
 */
router.delete("/lang/:id", langController.deleteLang);



module.exports = router;