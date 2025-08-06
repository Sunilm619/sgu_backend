const express = require('express')
const router = express.Router();
const { userdetails } = require('../Model/Users');

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());


router.post('/signup', async (req, res) => {
    try {
        // console.log(req.body);
        const existinguser = await userdetails.findOne({ email: req.body.email })
        // console.log(existinguser)
        if (existinguser) {
            // console.log(existinguser)
            return res.status(400).json({ msg: 'User already exists' });
        }
        else {
            const bcryptpassword = await bcrypt.hash(req.body.password, 10)
            console.log(bcryptpassword)
            const newUser = new userdetails({
                firstname: req.body.firstname,
                lastname: req.body.lastname,
                email: req.body.email,
                password: bcryptpassword
            });
            newUser.save()
            return res.status(200).json({ msg: "success" })
        }


    }
    catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

router.post('/login', async (req, res) => {
    try {
        const existinguser = await userdetails.findOne({ email: req.body.email })
        if (!existinguser) {
            return res.status(400).json({ msg: 'User not found' });
        }
        else {
            const isMatch = await bcrypt.compare(req.body.password, existinguser.password)
            if (!isMatch) {
                return res.status(400).json({ msg: 'Invalid Password' });
            }
            else {
                let payload = { _id: existinguser._id }
                const token = jwt.sign(payload, 'key', { expiresIn: '24h' })
                res.status(200).json({ msg: 'Login Success', token: token })
                // res.status(200).send('Login Success')

            }
        }
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;