import {Router}  from 'express';
let router = Router();

router.get('/', function(req, res, next){
    res.json({
        name: 'Login Page'
    });
});


export default router;