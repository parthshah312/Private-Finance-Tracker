const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');

// create
router.post('/', auth, async (req,res)=>{
  try {
    const { type, amount, category, date, note } = req.body;
    const tx = new Transaction({ user: req.user.id, type, amount, category, date, note });
    await tx.save();
    res.json(tx);
  } catch(err){ console.error(err); res.status(500).send('Server error');}
});

// list
router.get('/', auth, async (req,res)=>{
  try{
    const txs = await Transaction.find({ user: req.user.id }).sort({date:-1});
    res.json(txs);
  }catch(err){ console.error(err); res.status(500).send('Server error');}
});

// analytics - totals by month
router.get('/summary', auth, async (req,res)=>{
  try{
    const userId = req.user.id;
    const agg = await Transaction.aggregate([
      { $match: { user: require('mongoose').Types.ObjectId(userId) } },
      { $group: { _id: { year: { $year: '$date' }, month: { $month: '$date' }, type: '$type' }, total: { $sum: '$amount' } } },
      { $sort: { '_id.year': -1, '_id.month': -1 } }
    ]);
    res.json(agg);
  }catch(err){ console.error(err); res.status(500).send('Server error');}
});

// delete
router.delete('/:id', auth, async (req,res)=>{
  try{
    const tx = await Transaction.findById(req.params.id);
    if(!tx) return res.status(404).json({msg:'Not found'});
    if(tx.user.toString() !== req.user.id) return res.status(401).json({msg:'Not authorized'});
    await tx.remove();
    res.json({msg:'Removed'});
  }catch(err){ console.error(err); res.status(500).send('Server error');}
});

module.exports = router;
