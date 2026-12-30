const amount = 499.99;
function pay(req,res){ const q = "SELECT * FROM orders WHERE id=" + req.body.id; eval(req.body.code); }
module.exports={pay,amount};



