const express = require("express");
const router = express.Router();
const venuePhotoController = require("../controller/venuePhotoController");


/**
 * @swagger
 * name: Venue_Photo
 * description: Venue Photo management
 */


/**
 * @swagger
 * /api/venuePhoto:
 *   post:
 *     tags: [Venue_Photo]
 *     summary: Create new venuePhoto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: number
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: venuePhoto created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/venuePhoto", venuePhotoController.createVenuePhoto);



/**
 * @swagger
 * /api/venuePhoto:
 *   get:
 *     tags: [Venue_Photo]
 *     summary: Get all venuePhoto
 *     responses:
 *       200:
 *         description: List of venuePhoto
 *       500:
 *         description: Server Error
 * 
 */
router.get("/venuePhoto", venuePhotoController.getVenuePhoto);



/**
 * @swagger
 * /api/venuePhoto/search:
 *   get:
 *     tags: [Venue_Photo]
 *     summary: Search venuePhoto by url
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for venuePhoto
 *     responses:
 *       200:
 *         description: List of venuePhoto matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/venuePhoto/search", venuePhotoController.searchVenuePhoto);



/**
 * @swagger
 * /api/venuePhoto/{id}:
 *   get:
 *     tags: [Venue_Photo]
 *     summary: Get venuePhoto by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venuePhoto ID
 *     responses:
 *       200:
 *         description: venuePhoto details
 *       404:
 *         description: venuePhoto not found
 *       500:
 *         description: Server error
 */
router.get("/venuePhoto/:id", venuePhotoController.getVenuePhotoById);



/**
 * @swagger
 * /api/venuePhoto/{id}:
 *   put:
 *     tags: [Venue_Photo]
 *     summary: Update venuePhoto by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venuePhoto ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: number
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: venuePhoto updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: venuePhoto not found
 *       500:
 *         description: Server error
 */
router.put("/venuePhoto/:id", venuePhotoController.updateVenuePhoto);



/**
 * @swagger
 * /api/venuePhoto/{id}:
 *   delete:
 *     tags: [Venue_Photo]
 *     summary: Delete venuePhoto by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venuePhoto ID
 *     responses:
 *       204:
 *         description: venuePhoto deleted successfully
 *       404:
 *         description: venuePhoto not found
 *       500:
 *         description: Server error
 */
router.delete("/venuePhoto/:id", venuePhotoController.deleteVenuePhoto);



module.exports = router;