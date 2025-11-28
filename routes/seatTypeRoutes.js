const express = require("express");
const router = express.Router();
const seatTypeController = require("../controller/seatTypeController");


/**
 * @swagger
 * name: Seat_Type
 * description: Seat Type management
 */


/**
 * @swagger
 * /api/seatType:
 *   post:
 *     tags: [Seat_Type]
 *     summary: Create new seatType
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
 *         description: seatType created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/seatType", seatTypeController.createSeatType);



/**
 * @swagger
 * /api/seatType:
 *   get:
 *     tags: [Seat_Type]
 *     summary: Get all seatType
 *     responses:
 *       200:
 *         description: List of seatType
 *       500:
 *         description: Server Error
 * 
 */
router.get("/seatType", seatTypeController.getSeatType);



/**
 * @swagger
 * /api/seatType/search:
 *   get:
 *     tags: [Seat_Type]
 *     summary: Search seatType by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for seatType
 *     responses:
 *       200:
 *         description: List of seatType matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/seatType/search", seatTypeController.searchSeatType);



/**
 * @swagger
 * /api/seatType/{id}:
 *   get:
 *     tags: [Seat_Type]
 *     summary: Get seatType by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: seatType ID
 *     responses:
 *       200:
 *         description: seatType details
 *       404:
 *         description: seatType not found
 *       500:
 *         description: Server error
 */
router.get("/seatType/:id", seatTypeController.getSeatTypeById);



/**
 * @swagger
 * /api/seatType/{id}:
 *   put:
 *     tags: [Seat_Type]
 *     summary: Update seatType by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: seatType ID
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
 *         description: seatType updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: seatType not found
 *       500:
 *         description: Server error
 */
router.put("/seatType/:id", seatTypeController.updateSeatType);



/**
 * @swagger
 * /api/seatType/{id}:
 *   delete:
 *     tags: [Seat_Type]
 *     summary: Delete seatType by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: seatType ID
 *     responses:
 *       204:
 *         description: seatType deleted successfully
 *       404:
 *         description: seatType not found
 *       500:
 *         description: Server error
 */
router.delete("/seatType/:id", seatTypeController.deleteSeatType);



module.exports = router;