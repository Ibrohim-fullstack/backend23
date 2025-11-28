const express = require("express");
const router = express.Router();
const ticketStatusController = require("../controller/ticketStatusController");


/**
 * @swagger
 * name: Ticket_Status
 * description: Ticket Status management
 */


/**
 * @swagger
 * /api/ticketStatus:
 *   post:
 *     tags: [Ticket_Status]
 *     summary: Create new ticketStatus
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
 *         description: ticketStatus created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server Error
 */
router.post("/ticketStatus", ticketStatusController.createTicketStatus);



/**
 * @swagger
 * /api/ticketStatus:
 *   get:
 *     tags: [Ticket_Status]
 *     summary: Get all ticketStatus
 *     responses:
 *       200:
 *         description: List of ticketStatus
 *       500:
 *         description: Server Error
 * 
 */
router.get("/ticketStatus", ticketStatusController.getTicketStatus);



/**
 * @swagger
 * /api/ticketStatus/search:
 *   get:
 *     tags: [Ticket_Status]
 *     summary: Search ticketStatus by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for ticketStatus
 *     responses:
 *       200:
 *         description: List of ticketStatus matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/ticketStatus/search", ticketStatusController.searchTicketStatus);



/**
 * @swagger
 * /api/ticketStatus/{id}:
 *   get:
 *     tags: [Ticket_Status]
 *     summary: Get ticketStatus by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ticketStatus ID
 *     responses:
 *       200:
 *         description: ticketStatus details
 *       404:
 *         description: ticketStatus not found
 *       500:
 *         description: Server error
 */
router.get("/ticketStatus/:id", ticketStatusController.getTicketStatusById);



/**
 * @swagger
 * /api/ticketStatus/{id}:
 *   put:
 *     tags: [Ticket_Status]
 *     summary: Update ticketStatus by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ticketStatus ID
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
 *         description: ticketStatus updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: ticketStatus not found
 *       500:
 *         description: Server error
 */
router.put("/ticketStatus/:id", ticketStatusController.updateTicketStatus);



/**
 * @swagger
 * /api/ticketStatus/{id}:
 *   delete:
 *     tags: [Ticket_Status]
 *     summary: Delete ticketStatus by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ticketStatus ID
 *     responses:
 *       204:
 *         description: ticketStatus deleted successfully
 *       404:
 *         description: ticketStatus not found
 *       500:
 *         description: Server error
 */
router.delete("/ticketStatus/:id", ticketStatusController.deleteTicketStatus);



module.exports = router;