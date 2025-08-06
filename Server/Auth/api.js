const express = require('express');
const { HomeProfile, allproducts, onsaleproducts, product, onsalelap, laptopproduct } = require('../Model/Homedata.js');
const router = express.Router();
const { middle } = require('../Middleware/middel.js');
const { userdetails } = require('../Model/Users.js');
router.get('/home', async (req, res) => {
    try {
        let home = await HomeProfile.find({})
        let produtitem = await onsaleproducts.find({})
        let laptopitem = await onsalelap.find({})

        res.status(200).json({ home: home, productitem: produtitem, laptopitem: laptopitem })
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
}
)

router.get('/products/:id', async (req, res) => {
    try {
        // console.log(req.params)
        let productitem = await product.findOne({ _id: req.params.id })
        console.log(productitem)
        if (!productitem) {
            // console.log("not found")
            return res.status(404).send('The product with the given ID was not found.')
        }
        else {
            // console.log("found")
            console.log(productitem)
            res.status(200).json({ product: productitem })
        }
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }

})
router.get('/productslaptop/:id', async (req, res) => {
    try {
        console.log(req.params)
        let productitem = await laptopproduct.findOne({ _id: req.params.id })
        // console.log(productitem)
        if (!productitem) {
            // console.log("not found")
            return res.status(404).send('The product with the given ID was not found.')
        }
        else {
            // console.log("found")
            res.status(200).json({ product: productitem })
        }
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }

})

router.get('/findproduct', middle, async (req, res) => {
    try {
        const { search } = req.query;
        // console.log(employment_type, minimum_package, search)
        // Construct a query to filter jobs based on the provided parameters
        const query = {};
        console.log(search);
        // if (employment_type) {
        //     // console.log('Employment type');
        //     // Split the employment_type string into an array using commas as the delimiter
        //     const employmentTypesArray = employment_type.split(',');
        //     // Use $in operator to match any of the selected employment types
        //     query.employmentType = { $in: employmentTypesArray.map(type => new RegExp(type, 'i')) };

        // }

        // if (minimum_package) {
        //     // console.log('Minimum package');
        //     // Parse the minimum_package value and convert it to a numeric value (remove non-numeric characters)
        //     const minPackageValue = parseFloat(minimum_package.replace(/\D+/g, ''));

        //     if (!isNaN(minPackageValue)) {
        //         query.packagePerAnnum = { $gte: minPackageValue };
        //     }
        // }

        if (search) {
            console.log('Searching')
            query.title = { $regex: search, $options: 'i' }; // Case-insensitive title matching
        }
        console.log(query)

        // Find jobs that match the query
        const filteredJobs = await allproducts.find(query);
        console.log(filteredJobs)
        if (filteredJobs.length === 0) {
            return res.status(404).json({ message: 'No Items found' });
        }

        return res.json(filteredJobs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

router.get('/cart', middle, async (req, res) => {
    try {
        // console.log(req.id)
        // res.status(200).json({ cart: "req" })
        const id = req.id
        console.log(id)

        let completeprofile = await userdetails.findOne({ _id: id })
        res.status(200).json({ user: completeprofile })
        console.log(completeprofile)
    } catch (err) {
        console.error(err)
        res.status(500).send('Server Error')
    }
})
module.exports = router;