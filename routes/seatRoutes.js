const express = require("express");
const router = express.Router();
const seatController = require("../controller/seatController");


/**
 * @swagger
 * name: Seat
 * description: Seat management
 */


/**
 * @swagger
 * /api/seat:
 *   post:
 *     tags: [Seat]
 *     summary: Create new seat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: number
 *               row_number:
 *                 type: number
 *               number:
 *                 type: number
 *               location_in_schema:
 *                 type: string
 *               venue_id:
 *                 type: number
 *               seat_type_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: seat created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/seat", seatController.createSeat);



/**
 * @swagger
 * /api/seat:
 *   get:
 *     tags: [Seat]
 *     summary: Get all seat
 *     responses:
 *       200:
 *         description: List of seat
 *       500:
 *         description: Server Error
 * 
 */
router.get("/seat", seatController.getSeat);



/**
 * @swagger
 * /api/seat/search:
 *   get:
 *     tags: [Seat]
 *     summary: Search seat by schema
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for seat
 *     responses:
 *       200:
 *         description: List of seat matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/seat/search", seatController.searchSeat);



/**
 * @swagger
 * /api/seat/{id}:
 *   get:
 *     tags: [Seat]
 *     summary: Get seat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: seat ID
 *     responses:
 *       200:
 *         description: seat details
 *       404:
 *         description: seat not found
 *       500:
 *         description: Server error
 */
router.get("/seat/:id", seatController.getSeatById);



/**
 * @swagger
 * /api/seat/{id}:
 *   put:
 *     tags: [Seat]
 *     summary: Update seat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: seat ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: number
 *               row_number:
 *                 type: number
 *               number:
 *                 type: number
 *               location_in_schema:
 *                 type: string
 *               venue_id:
 *                 type: number
 *               seat_type_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: seat updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: seat not found
 *       500:
 *         description: Server error
 */
router.put("/seat/:id", seatController.updateSeat);



/**
 * @swagger
 * /api/seat/{id}:
 *   delete:
 *     tags: [Seat]
 *     summary: Delete seat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: seat ID
 *     responses:
 *       204:
 *         description: seat deleted successfully
 *       404:
 *         description: seat not found
 *       500:
 *         description: Server error
 */
router.delete("/seat/:id", seatController.deleteSeat);



module.exports = router;