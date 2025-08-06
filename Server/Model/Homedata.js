const mongoose = require("mongoose");
const onsale = new mongoose.Schema([
  {
    discounttag: String,
    imgurl: String,
    content: String,
    price: Number,
    reviewcount: Number,
    ratingcount: Number,
  },
]);
const Homedata = new mongoose.Schema({
  largecard: [
    {
      name: String,
      imageUrl: String,
      para: String,
      buttontext: String,
    },
  ],
  cards: [
    {
      products: String,
      productsname: String,
      imageUrl: String,
      para: String,
      buttontext: String,
    },
  ],
  topdeal: [
    {
      imgurl: String,
      title: String,
      price: Number,
      pricestriken: Number,
      Reviewcount: Number,
      liitem: String,
      liitemOne: String,
      liitemTwo: String,
      soldnumber: Number,
      discount: Number,
    },
  ],
  fresharrivals: [
    {
      imgurl: String,
      fresharrivals: String,
      content: String,
      title: String,
    },
  ],
  excitingdeals: [
    {
      imgurl: String,
      fresharrivals: String,
      content: String,
      title: String,
    },
  ],
  shopbycategory: [
    {
      imgurl: String,
      Category: String,
      liparaone: String,
      liparatwo: String,
      liparathree: String,
      liparafour: String,
      liparafive: String,
      liparasix: String,
    },
  ],
  Recommended: [
    {
      imgurl: String,
      recomdproduct: String,
      reviewcount: String,
      content: String,
      title: String,
    },
  ],
});

const productdetails = new mongoose.Schema([
  {
    imgurl: String,
    title: String,
    licontent: String,
    lititle: String,
    liparaone: String,
    liparatwo: String,
    liparathree: String,
    reviewcount: Number,
    ratingcount: Number,
    deliverytime: Number,
    sku: String,
    vendor: String,
    category: String,
    tags: String,
    price: Number,
    widthimg: String,
    availability: String,
    description: String,
    addinfo: String,
    shippingandreturn: String,
    reviews: String,
    broadimg: String,
    workwonderswithease: String,
    imgone: String,
    imgtwo: String,
    imgthree: String,
    productsupremequality: String,
    relatedproduscts: [onsale],
    addtinalinfo: [{
      Color: String,
      ProductType: String,
      Storage: String,
      Brand: String,
      Display: String,
      Capacity: String,
      Chip: String,
      CameraandVideo: String,
      FrontCamera: String,
      BatteryLife: String,
      IntheBox: String,
      Height: String,
      Width: String,
      Weight: String,
      MobileNetwork: String,

    }],
    shipping: [{
      lione: String,
      litwo: String,
      litthree: String,
      lifour: String,
      lifive: String,

    }],
    returnexchange: [{
      lione: String,
      litwo: String
    }]

  },
]);
const laptop = new mongoose.Schema([
  {
    imgurl: String,
    title: String,
    licontent: String,
    lititle: String,
    liparaone: String,
    liparatwo: String,
    liparathree: String,
    reviewcount: Number,
    ratingcount: Number,
    deliverytime: Number,
    sku: String,
    vendor: String,
    category: String,
    tags: String,
    price: Number,
    widthimg: String,
    availability: String,
    description: String,
    addinfo: String,
    shippingandreturn: String,
    reviews: String,
    broadimg: String,
    workwonderswithease: String,
    imgone: String,
    imgtwo: String,
    imgthree: String,
    productsupremequality: String,
    relatedproduscts: [onsale],
    addtinalinfo: [{
      Color: String,
      ProductType: String,
      Storage: String,
      Brand: String,
      Display: String,
      Capacity: String,
      Chip: String,
      CameraandVideo: String,
      FrontCamera: String,
      BatteryLife: String,
      IntheBox: String,
      Height: String,
      Width: String,
      Weight: String,
      MobileNetwork: String,

    }],
    shipping: [{
      lione: String,
      litwo: String,
      litthree: String,
      lifour: String,
      lifive: String,

    }],
    returnexchange: [{
      lione: String,
      litwo: String
    }]

  },
]);
const laponsale = new mongoose.Schema([
  {
    discounttag: String,
    imgurl: String,
    content: String,
    price: Number,
    reviewcount: Number,
    ratingcount: Number,
  },
]);

const allproduct = new mongoose.Schema([
  {
    imgurl: String,
    title: String,
    licontent: String,
    lititle: String,
    liparaone: String,
    liparatwo: String,
    liparathree: String,
    reviewcount: Number,
    ratingcount: Number,
    deliverytime: Number,
    sku: String,
    vendor: String,
    category: String,
    tags: String,
    price: Number,
    widthimg: String,
    availability: String,
    description: String,
    addinfo: String,
    shippingandreturn: String,
    reviews: String,
    broadimg: String,
    workwonderswithease: String,
    imgone: String,
    imgtwo: String,
    imgthree: String,
    productsupremequality: String,
    relatedproduscts: [onsale],
    addtinalinfo: [{
      Color: String,
      ProductType: String,
      Storage: String,
      Brand: String,
      Display: String,
      Capacity: String,
      Chip: String,
      CameraandVideo: String,
      FrontCamera: String,
      BatteryLife: String,
      IntheBox: String,
      Height: String,
      Width: String,
      Weight: String,
      MobileNetwork: String,

    }],
    shipping: [{
      lione: String,
      litwo: String,
      litthree: String,
      lifour: String,
      lifive: String,

    }],
    returnexchange: [{
      lione: String,
      litwo: String
    }]

  },

])
const laptopproduct = mongoose.model("laptopproduct", laptop);
const allproducts = mongoose.model("allproducts", allproduct);
const onsalelap = mongoose.model("onsalelap", laponsale);
const product = mongoose.model("product", productdetails);
const onsaleproducts = mongoose.model("onsaleproducts", onsale);
const HomeProfile = mongoose.model("HomeProfile", Homedata);

module.exports = { HomeProfile, onsaleproducts, allproducts, product, onsalelap, laptopproduct };

