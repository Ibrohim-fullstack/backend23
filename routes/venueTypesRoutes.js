const express = require("express");
const router = express.Router();
const venueTypesController = require("../controller/venueTypesController");


/**
 * @swagger
 * name: Venue_Types
 * description: Venue Types management
 */


/**
 * @swagger
 * /api/venueTypes:
 *   post:
 *     tags: [Venue_Types]
 *     summary: Create new venueTypes
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: number
 *               types_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: venueTypes created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/venueTypes", venueTypesController.createVenueTypes);



/**
 * @swagger
 * /api/venueTypes:
 *   get:
 *     tags: [Venue_Types]
 *     summary: Get all venueTypes
 *     responses:
 *       200:
 *         description: List of venueTypes
 *       500:
 *         description: Server Error
 * 
 */
router.get("/venueTypes", venueTypesController.getVenueTypes);



/**
 * @swagger
 * /api/venueTypes/{id}:
 *   get:
 *     tags: [Venue_Types]
 *     summary: Get venueTypes by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venueTypes ID
 *     responses:
 *       200:
 *         description: venueTypes details
 *       404:
 *         description: venueTypes not found
 *       500:
 *         description: Server error
 */
router.get("/venueTypes/:id", venueTypesController.getVenueTypesById);



/**
 * @swagger
 * /api/venueTypes/{id}:
 *   put:
 *     tags: [Venue_Types]
 *     summary: Update venueTypes by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venueTypes ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: number
 *               types_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: venueTypes updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: venueTypes not found
 *       500:
 *         description: Server error
 */
router.put("/venueTypes/:id", venueTypesController.updateVenueTypes);



/**
 * @swagger
 * /api/venueTypes/{id}:
 *   delete:
 *     tags: [Venue_Types]
 *     summary: Delete venueTypes by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: venueTypes ID
 *     responses:
 *       204:
 *         description: venueTypes deleted successfully
 *       404:
 *         description: venueTypes not found
 *       500:
 *         description: Server error
 */
router.delete("/venueTypes/:id", venueTypesController.deleteVenueTypes);



module.exports = router;