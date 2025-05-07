const router = require('express').Router()
const {getUserHistory,saveDetection} = require('../controller/detect.controller')

router.get('/history',getUserHistory)
router.post('/history',saveDetection)

module.exports = router