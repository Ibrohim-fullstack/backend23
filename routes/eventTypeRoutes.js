const express = require("express");
const router = express.Router();
const eventTypeController = require("../controller/eventTypeController");


/**
 * @swagger
 * name: Event_Type
 * description: Event Type management
 */


/**
 * @swagger
 * /api/eventType:
 *   post:
 *     tags: [Event_Type]
 *     summary: Create new eventType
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
 *         description: eventType created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/eventType", eventTypeController.createEventType);



/**
 * @swagger
 * /api/eventType:
 *   get:
 *     tags: [Event_Type]
 *     summary: Get all eventType
 *     responses:
 *       200:
 *         description: List of eventType
 *       500:
 *         description: Server Error
 * 
 */
router.get("/eventType", eventTypeController.getEventType);



/**
 * @swagger
 * /api/eventType/search:
 *   get:
 *     tags: [Event_Type]
 *     summary: Search eventType by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for eventType
 *     responses:
 *       200:
 *         description: List of eventType matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/eventType/search", eventTypeController.searchEventType);



/**
 * @swagger
 * /api/eventType/{id}:
 *   get:
 *     tags: [Event_Type]
 *     summary: Get eventType by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: eventType ID
 *     responses:
 *       200:
 *         description: eventType details
 *       404:
 *         description: eventType not found
 *       500:
 *         description: Server error
 */
router.get("/eventType/:id", eventTypeController.getEventTypeById);



/**
 * @swagger
 * /api/eventType/{id}:
 *   put:
 *     tags: [Event_Type]
 *     summary: Update eventType by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: eventType ID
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
 *         description: eventType updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: eventType not found
 *       500:
 *         description: Server error
 */
router.put("/eventType/:id", eventTypeController.updateEventType);



/**
 * @swagger
 * /api/eventType/{id}:
 *   delete:
 *     tags: [Event_Type]
 *     summary: Delete eventType by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: eventType ID
 *     responses:
 *       204:
 *         description: eventType deleted successfully
 *       404:
 *         description: eventType not found
 *       500:
 *         description: Server error
 */
router.delete("/eventType/:id", eventTypeController.deleteEventType);



module.exports = router;