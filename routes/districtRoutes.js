const express = require("express");
const router = express.Router();
const districtController = require("../controller/districtController");


/**
 * @swagger
 * name: District
 * description: District management
 */


/**
 * @swagger
 * /api/district:
 *   post:
 *     tags: [District]
 *     summary: Create new district
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               region_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: district created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/district", districtController.createDistrict);



/**
 * @swagger
 * /api/district:
 *   get:
 *     tags: [District]
 *     summary: Get all district
 *     responses:
 *       200:
 *         description: List of district
 *       500:
 *         description: Server Error
 * 
 */
router.get("/district", districtController.getDistrict);



/**
 * @swagger
 * /api/district/search:
 *   get:
 *     tags: [District]
 *     summary: Search district by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for district
 *     responses:
 *       200:
 *         description: List of district matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/district/search", districtController.searchDistrict);



/**
 * @swagger
 * /api/district/{id}:
 *   get:
 *     tags: [District]
 *     summary: Get district by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: district ID
 *     responses:
 *       200:
 *         description: district details
 *       404:
 *         description: district not found
 *       500:
 *         description: Server error
 */
router.get("/district/:id", districtController.getDistrictById);



/**
 * @swagger
 * /api/district/{id}:
 *   put:
 *     tags: [District]
 *     summary: Update district by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: district ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               region_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: district updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: district not found
 *       500:
 *         description: Server error
 */
router.put("/district/:id", districtController.updateDistrict);



/**
 * @swagger
 * /api/district/{id}:
 *   delete:
 *     tags: [District]
 *     summary: Delete district by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: district ID
 *     responses:
 *       204:
 *         description: district deleted successfully
 *       404:
 *         description: district not found
 *       500:
 *         description: Server error
 */
router.delete("/district/:id", districtController.deleteDistrict);



module.exports = router;