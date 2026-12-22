const express = require('express');
const controller = require('../controllers/issueController');

const router = express.Router();

router.post('/', controller.issueBook);
router.get('/', controller.getIssues);
router.put('/:id/return', controller.returnBook);

module.exports = router;
