const router = require('express').Router()
const {Signup,Login,verifyAuthentication} = require('../controller/auth.controller')

router.post('/login',Login)

router.post('/signup',Signup)

router.get('/verify-authentication',verifyAuthentication)

module.exports = router