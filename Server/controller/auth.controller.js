const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../db/pool'); 

const Signup = (req, res) => {
  const { fullName, phone, email, password, state, district, village, landSize, crop, language } = req.body;


  if (!fullName || !phone || !password || !state || !district || !village || !landSize || !crop || !language) {
    return res.status(400).json({ error: 'All fields are required' });
  }


  pool.query('SELECT * FROM farmers2 WHERE email = ?', [email], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }


    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        return res.status(500).json({ error: 'Password hashing error' });
      }


      const query = `
        INSERT INTO farmers2 (full_name, phone, email, password, state, district, village, land_size, crop, language)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      pool.query(
        query,
        [fullName, phone, email, hashedPassword, state, district, village, landSize, crop, language],
        (err, results) => {
          if (err) {
            
            return res.status(500).json({ error: 'Error inserting data into the database' });
          }


          const token = jwt.sign({ id: results.insertId, email: email }, process.env.JWT_KEY, { expiresIn: '3d' });
         
          return res.status(201).json({
            message: 'User registered successfully',
            token: token,
            user: {
              id: results.insertId,
              fullName,
              phone,
              email,
              state,
              district,
              village,
              landSize,
              crop,
              language,
            },
          });
        }
      );
    });
  });
};

const Login = (req,res)=>{
    try{
        const {email,password} = req.body
       
        pool.query('select * from farmers2 where email=?',[email],(err,results)=>{
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }

            if (results.length === 0) {
                return res.status(404).json({ error: 'User not found' });
            }

            const user = results[0];

            bcrypt.compare(password, user.password, (err, isMatch) => {
                if (err) {
                  return res.status(500).json({ error: 'Server error' });
                }

                if (!isMatch) {
                  return res.status(401).json({ error: 'Invalid credentials' });
                }

                const token = jwt.sign(
                  { id: user.id},
                  process.env.JWT_KEY,
                  { expiresIn: '7d' }
                );


                return res.status(200).json({
                  message: 'Login successful',
                  token,
                  user: user
                });
              });

        })
    }catch(err){
        return res.status(500).json({error:'Server Error'})
    }
}


const verifyAuthentication = (req,res)=>{
    try{
        const token = req.headers.authorization
        verify(token,process.env.JWT_KEY,(err,decode)=>{
            if (err) throw res.status(403).json({ message: "Invalid token" });
            const {id} = decode;
            const refreshToken = sign({id},process.env.JWT_KEY,{
            'expiresIn':'3d'
            })
            return res.status(200).json({message:'Authenticated User',token:refreshToken})
        })
    }catch(err){
        return res.status(500).json({error:'Server Error'})
    }
}


module.exports  = {Signup,Login,verifyAuthentication}