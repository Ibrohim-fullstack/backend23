const express = require("express");
const router = express.Router();
const eventController = require("../controller/eventController");


/**
 * @swagger
 * name: Event
 * description: Event management
 */


/**
 * @swagger
 * /api/event:
 *   post:
 *     tags: [Event]
 *     summary: Create new event
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               release_date:
 *                 type: string
 *               event_type_id:
 *                 type: number
 *               human_category_id:
 *                 type: number
 *               venue_id:
 *                 type: number
 *               lang_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: event created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/event", eventController.createEvent);



/**
 * @swagger
 * /api/event:
 *   get:
 *     tags: [Event]
 *     summary: Get all event
 *     responses:
 *       200:
 *         description: List of event
 *       500:
 *         description: Server Error
 * 
 */
router.get("/event", eventController.getEvent);



/**
 * @swagger
 * /api/event/search:
 *   get:
 *     tags: [Event]
 *     summary: Search event by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for event
 *     responses:
 *       200:
 *         description: List of event matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/event/search", eventController.searchEvent);



/**
 * @swagger
 * /api/event/{id}:
 *   get:
 *     tags: [Event]
 *     summary: Get event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: event ID
 *     responses:
 *       200:
 *         description: event details
 *       404:
 *         description: event not found
 *       500:
 *         description: Server error
 */
router.get("/event/:id", eventController.getEventById);



/**
 * @swagger
 * /api/event/{id}:
 *   put:
 *     tags: [Event]
 *     summary: Update event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: event ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               release_date:
 *                 type: string
 *               event_type_id:
 *                 type: number
 *               human_category_id:
 *                 type: number
 *               venue_id:
 *                 type: number
 *               lang_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: event updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: event not found
 *       500:
 *         description: Server error
 */
router.put("/event/:id", eventController.updateEvent);



/**
 * @swagger
 * /api/event/{id}:
 *   delete:
 *     tags: [Event]
 *     summary: Delete event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: event ID
 *     responses:
 *       204:
 *         description: event deleted successfully
 *       404:
 *         description: event not found
 *       500:
 *         description: Server error
 */
router.delete("/event/:id", eventController.deleteEvent);



module.exports = router;