const express = require('express')
const cors = require('cors')
const morgan  = require('morgan')

require('dotenv').config()

const PORT = process.env.PORT

const app = express()

app.use(express.json()) 
app.use(cors())
app.use(morgan('dev'))

const authRouter = require('./routes/auth.route')
const detectRouter = require('./routes/detect.route')
const pool = require('./db/pool')


app.use('/',authRouter)
app.use('/',detectRouter)
app.get('/history/:userId', async (req, res) => {
    const userId = req.params.userId;
    console.log(userId)
    try {
      pool.query(
        'SELECT * FROM detection_history2 WHERE user_id = ? ORDER BY detection_date DESC',
        [userId],
        (err, rows) => {
          if (err) {
            console.error('Error fetching history:', err);

            return res.status(500).json({ error: 'Failed to fetch detection history' });
          }
          console.log(rows)
          res.json(rows); 
        }
      );
    } catch (error) {
      console.error('Error fetching history:', error);
      res.status(500).json({ error: 'Failed to fetch detection history' });
    }
  });
  

app.get('/server-check',(req,res)=>{
    console.log("Server Running...")
})

app.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`)
})