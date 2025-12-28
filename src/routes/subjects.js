const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const auth = require('../middleware/auth');

// Créer un sujet
router.post('/', auth, subjectController.createSubject);

// Obtenir tous les sujets actifs
router.get('/active', auth, subjectController.getActiveSubjects);

// Obtenir mes sujets
router.get('/my-subjects', auth, subjectController.getMySubjects);

// Rejoindre un sujet
router.post('/:subjectId/join', auth, subjectController.joinSubject);

// Fermer un sujet
router.put('/:subjectId/close', auth, subjectController.closeSubject);

module.exports = router;