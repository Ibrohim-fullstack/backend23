const express = require("express");
const router = express.Router();
const regionController = require("../controller/regionController");


/**
 * @swagger
 * name: Region
 * description: Region management
 */


/**
 * @swagger
 * /api/region:
 *   post:
 *     tags: [Region]
 *     summary: Create new Region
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
 *         description: Region created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/region", regionController.createRegion);



/**
 * @swagger
 * /api/region:
 *   get:
 *     tags: [Region]
 *     summary: Get all Region
 *     responses:
 *       200:
 *         description: List of Region
 *       500:
 *         description: Server Error
 * 
 */
router.get("/region", regionController.getRegion);



/**
 * @swagger
 * /api/region/search:
 *   get:
 *     tags: [Region]
 *     summary: Search Region by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Region
 *     responses:
 *       200:
 *         description: List of Region matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/region/search", regionController.searchRegion);



/**
 * @swagger
 * /api/region/{id}:
 *   get:
 *     tags: [Region]
 *     summary: Get Region by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region ID
 *     responses:
 *       200:
 *         description: Region details
 *       404:
 *         description: Region not found
 *       500:
 *         description: Server error
 */
router.get("/region/:id", regionController.getRegionById);



/**
 * @swagger
 * /api/region/{id}:
 *   put:
 *     tags: [Region]
 *     summary: Update Region by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region ID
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
 *         description: Region updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Region not found
 *       500:
 *         description: Server error
 */
router.put("/region/:id", regionController.updateRegion);



/**
 * @swagger
 * /api/region/{id}:
 *   delete:
 *     tags: [Region]
 *     summary: Delete Region by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Region ID
 *     responses:
 *       204:
 *         description: Region deleted successfully
 *       404:
 *         description: Region not found
 *       500:
 *         description: Server error
 */
router.delete("/region/:id", regionController.deleteRegion);



module.exports = router;