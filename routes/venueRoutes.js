const express = require("express");
const router = express.Router();
const venueController = require("../controller/venueController");


/**
 * @swagger
 * name: Venue
 * description: Venue management
 */


/**
 * @swagger
 * /api/venue:
 *   post:
 *     tags: [Venue]
 *     summary: Create new venue
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: venue created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/venue", venueController.createVenue);



/**
 * @swagger
 * /api/venue:
 *   get:
 *     tags: [Venue]
 *     summary: Get all venue
 *     responses:
 *       200:
 *         description: List of venue
 *       500:
 *         description: Server Error
 * 
 */
router.get("/venue", venueController.getVenue);



/**
 * @swagger
 * /api/venue/search:
 *   get:
 *     tags: [Venue]
 *     summary: Search venue by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for venue
 *     responses:
 *       200:
 *         description: List of venue matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/venue/search", venueController.searchVenue);



/**
 * @swagger
 * /api/venue/{id}:
 *   get:
 *     tags: [Venue]
 *     summary: Get venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venue ID
 *     responses:
 *       200:
 *         description: venue details
 *       404:
 *         description: venue not found
 *       500:
 *         description: Server error
 */
router.get("/venue/:id", venueController.getVenueById);



/**
 * @swagger
 * /api/venue/{id}:
 *   put:
 *     tags: [Venue]
 *     summary: Update venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venue ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: venue updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: venue not found
 *       500:
 *         description: Server error
 */
router.put("/venue/:id", venueController.updateVenue);



/**
 * @swagger
 * /api/venue/{id}:
 *   delete:
 *     tags: [Venue]
 *     summary: Delete venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venue ID
 *     responses:
 *       204:
 *         description: venue deleted successfully
 *       404:
 *         description: venue not found
 *       500:
 *         description: Server error
 */
router.delete("/venue/:id", venueController.deleteVenue);



module.exports = router;