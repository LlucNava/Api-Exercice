import {Router}  from 'express';
let router = Router();

router.get('/', function(req, res, next){
    res.json({
        name: 'Not Found Page'
    });
});


export default router;