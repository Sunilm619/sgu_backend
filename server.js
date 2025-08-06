const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 4000 || process.env.PORT;

const {
  HomeProfile,
  allproducts,
  onsaleproducts,
  product,
  laptopproduct,
  onsalelap,
} = require("./Server/Model/Homedata.js");
const cors = require("cors");
app.use(cors());
app.use(express.json());
const { userdetails } = require("./Server/Model/Users.js");
app.listen(port, () => console.log("listening on port " + port));

mongoose
  .connect(
    "mongodb+srv://sunilmanga60:bangbang-23@sunilm19.ne13j3y.mongodb.net/mern?retryWrites=true&w=majority&appName=sunilm19"
  )
  .then(() => {
    console.log("Connected");
  })
  .catch((e) => {
    console.log(`Error connecting to`, e);
  });

const sendatatodatabase = async () => {
  // const data = [
  //   {
  //     discounttag: "Hot Deal",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_1_1.jpg?v=1697644653",
  //     content: "Samsung Galaxy S21 Ultra 5G 128GB Phantom Black",
  //     price: 99999,
  //     reviewcount: 250,
  //     ratingcount: 4.8,
  //   },
  //   {
  //     discounttag: "Limited Time",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_2_1.jpg?v=1697644653",
  //     content: "Apple MacBook Pro 16-inch, 16GB RAM, 512GB SSD - Silver",
  //     price: 194999,
  //     reviewcount: 120,
  //     ratingcount: 4.6,
  //   },
  //   {
  //     discounttag: "Best Seller",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_3_1.jpg?v=1697644653",
  //     content: "Sony WH-1000XM4 Wireless Noise-Canceling Over-Ear Headphones",
  //     price: 29999,
  //     reviewcount: 320,
  //     ratingcount: 4.7,
  //   },
  //   {
  //     discounttag: "New Arrival",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_4_1.jpg?v=1697644653",
  //     content: "Dell XPS 13 Laptop, 8GB RAM, 256GB SSD - Platinum Silver",
  //     price: 89999,
  //     reviewcount: 150,
  //     ratingcount: 4.5,
  //   },
  //   {
  //     discounttag: "Special Offer",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_5_1.jpg?v=1697644653",
  //     content: "Apple iPad Pro 11-inch, 128GB Wi-Fi - Space Gray",
  //     price: 79999,
  //     reviewcount: 180,
  //     ratingcount: 4.6,
  //   },
  //   {
  //     discounttag: "Clearance",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_6_1.jpg?v=1697644653",
  //     content: "Bose QuietComfort 35 II Wireless Bluetooth Headphones",
  //     price: 25999,
  //     reviewcount: 200,
  //     ratingcount: 4.8,
  //   },
  //   {
  //     discounttag: "New",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_7_1.jpg?v=1697644653",
  //     content:
  //       "Microsoft Surface Pro 7, 12.3-inch Touch-Screen, 8GB RAM, 128GB SSD",
  //     price: 89999,
  //     reviewcount: 140,
  //     ratingcount: 4.5,
  //   },
  //   {
  //     discounttag: "Hot Deal",
  //     imgurl:
  //       "https://demo-morata.myshopify.com/cdn/shop/products/products_8_1.jpg?v=1697644653",
  //     content: "Google Pixel 6 Pro 128GB 5G - Stormy Black",
  //     price: 74999,
  //     reviewcount: 230,
  //     ratingcount: 4.7,
  //   },
  // ];

  const specificdata = [
    {
      discounttag: 20,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_1_1.jpg?v=1697644653",
      title: "Samsung Galaxy S21 Ultra 5G 128GB Phantom Black",
      licontent: "20 sold in the last hour",
      lititle: "25 people are watching",
      liparaone: "108MP Camera with 100x Space Zoom.",
      liparatwo: "5000mAh Battery with Fast Charging.",
      liparathree: "12GB RAM, 128GB Storage, Exynos 2100.",
      reviewcount: 250,
      ratingcount: 4.8,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_5.jpg?v=1699289848",
      deliverytime: 3,
      sku: "SG-ULTRA-128",
      vendor: "Samsung",
      category: "Best Selling, Featured Products",
      tags: "Smart Phones & Tablets",
      price: 99999,
      availability: "In Stock",
      description:
        "Samsung Galaxy S21 Ultra comes with a 108MP camera, 8K video recording, and a dynamic AMOLED 2X display. It's a powerhouse for those who demand the best from their smartphone.",
      addinfo:
        "Includes Samsung Care+ for extended warranty and accidental damage coverage.",
      shippingandreturn:
        "Complimentary shipping within 1 to 5 business days. Next-day delivery options are available.",
      reviews: "Amazing performance and camera quality. Worth every penny!",
      workwonderswithease:
        "Handles intensive tasks and multitasking with ease thanks to the Exynos 2100.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_2.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_3.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_4.jpg?v=1699289847",
      productsupremequality:
        "Top-tier build quality with Gorilla Glass Victus and an aluminum frame.",
      addtinalinfo: [
        {
          Color: "Space Black, Silver, Red",
          ProductType: "New, Renewed, Refurbished, Used",
          Storage: "64GB, 512GB, 2TB",
          Brand: "Apple",
          Display: "10.9‑inch Liquid Retina display with True Tone",
          Capacity: "128GB, 256GB, 512GB",
          Chip: "Apple M1 with 8-core CPU, 8-core GPU",
          CameraandVideo: "12MP – 4K Video",
          FrontCamera:
            "12MP Ultra Wide frontcamera with Center Stage and Smart HDR 3",
          BatteryLife:
            "Up to 10 hours on Wi‑Fi, Up to 9 hours using cellular data network",
          IntheBox:
            "iPad Air, USB-C Charge Cable (1 meter), 20W USB-C Power Adapter",
          Height: "9.74 inches (247.6 mm)",
          Width: "7.02 inches (178.5 mm)",
          Weight:
            "1.0 pound (458 grams) Wi-Fi model; 1.02 pounds (462 grams) Wi-Fi",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 15,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_2_1.jpg?v=1697644653",
      title: "Apple iPhone 13 Pro Max 256GB Sierra Blue",
      licontent: "15 sold in the last hour",
      lititle: "30 people are watching",
      liparaone:
        "ProMotion technology with adaptive refresh rates up to 120Hz.",
      liparatwo: "A15 Bionic chip for lightning-fast performance.",
      liparathree: "12MP TrueDepth frontcamera with Night mode.",
      reviewcount: 180,
      ratingcount: 4.7,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_10.jpg?v=1699289848",
      deliverytime: 2,
      sku: "IP-13PM-256",
      vendor: "Apple",
      category: "Best Selling, New Arrivals",
      tags: "Smart Phones & Tablets",
      price: 109999,
      availability: "In Stock",
      description:
        "iPhone 13 Pro Max features a Super Retina XDR display and the most advanced camera system ever on an iPhone.",
      addinfo: "Includes one year of Apple TV+ and AppleCare+.",
      shippingandreturn: "Free shipping and returns within 30 days.",
      reviews: "The best iPhone yet, with stunning display and performance.",
      workwonderswithease:
        "Effortlessly handles heavy multitasking with the A15 Bionic chip.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_11.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_12.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_13.jpg?v=1699289847",
      productsupremequality:
        "Built with surgical-grade stainless steel and Ceramic Shield.",
      addtinalinfo: [
        {
          Color: "Sierra Blue, Graphite, Gold, Silver",
          ProductType: "New, Renewed, Refurbished, Used",
          Storage: "128GB, 256GB, 512GB, 1TB",
          Brand: "Apple",
          Display: "6.7-inch Super Retina XDR display",
          Capacity: "256GB, 512GB, 1TB",
          Chip: "A15 Bionic",
          CameraandVideo:
            "12MP Ultra Wide, Wide, and Telephoto cameras, 4K Dolby Vision HDR recording",
          FrontCamera: "12MP TrueDepth camera",
          BatteryLife: "Up to 28 hours talk time",
          IntheBox:
            "iPhone 13 Pro Max, USB-C to Lightning Cable, Documentation",
          Height: "160.8 mm",
          Width: "78.1 mm",
          Weight: "238 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 25,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_3_1.jpg?v=1697644653",
      title: "OnePlus 9 Pro 5G 128GB Pine Green",
      licontent: "25 sold in the last hour",
      lititle: "20 people are watching",
      liparaone: "48MP Quad Camera with Hasselblad Color Calibration.",
      liparatwo: "4500mAh Battery with Warp Charge 65T.",
      liparathree: "120Hz Fluid Display with LTPO technology.",
      reviewcount: 210,
      ratingcount: 4.6,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_14.jpg?v=1699289848",
      deliverytime: 4,
      sku: "OP-9P-128",
      vendor: "OnePlus",
      category: "New Arrivals, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 69999,
      availability: "In Stock",
      description:
        "OnePlus 9 Pro comes with a state-of-the-art 120Hz Fluid Display and a 48MP quad-camera setup co-developed with Hasselblad.",
      addinfo: "Includes Warp Charge 65T and a case.",
      shippingandreturn: "Free shipping and 14-day returns policy.",
      reviews:
        "The camera quality is top-notch, and the fast charging is incredibly convenient.",
      workwonderswithease: "Handles gaming and multitasking with ease.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_15.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_16.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_17.jpg?v=1699289847",
      productsupremequality:
        "Premium build quality with Gorilla Glass 5 front and back.",
      addtinalinfo: [
        {
          Color: "Pine Green, Stellar Black, Morning Mist",
          ProductType: "New, Renewed, Refurbished, Used",
          Storage: "128GB, 256GB",
          Brand: "OnePlus",
          Display: "6.7-inch QHD+ Fluid AMOLED",
          Capacity: "128GB, 256GB",
          Chip: "Snapdragon 888",
          CameraandVideo:
            "48MP main, 50MP ultra-wide, 8MP telephoto, 2MP monochrome",
          FrontCamera: "16MP with EIS",
          BatteryLife: "Up to 9 hours on Wi‑Fi",
          IntheBox:
            "OnePlus 9 Pro, Warp Charge 65T Adapter, USB Cable, Documentation",
          Height: "163.2 mm",
          Width: "73.6 mm",
          Weight: "197 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 30,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_4_1.jpg?v=1697644653",
      title: "Google Pixel 6 Pro 128GB Stormy Black",
      licontent: "30 sold in the last hour",
      lititle: "15 people are watching",
      liparaone: "50MP triple rear camera with advanced AI.",
      liparatwo: "5000mAh battery with fast and wireless charging.",
      liparathree: "120Hz Smooth Display with adaptive refresh rate.",
      reviewcount: 160,
      ratingcount: 4.8,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_18.jpg?v=1699289848",
      deliverytime: 5,
      sku: "GP-6P-128",
      vendor: "Google",
      category: "Featured Products, New Arrivals",
      tags: "Smart Phones & Tablets",
      price: 84999,
      availability: "In Stock",
      description:
        "Google Pixel 6 Pro comes with the latest Google Tensor processor and a stunning 120Hz OLED display.",
      addinfo: "Includes Google One membership for cloud storage.",
      shippingandreturn: "Free shipping and easy returns within 14 days.",
      reviews: "Exceptional camera performance and smooth user experience.",
      workwonderswithease:
        "Efficiently manages multitasking and high-performance applications.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_19.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_20.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_21.jpg?v=1699289847",
      productsupremequality: "Designed with a sleek glass and aluminum build.",
      addtinalinfo: [
        {
          Color: "Stormy Black, Cloudy White, Sorta Sunny",
          ProductType: "New, Renewed, Refurbished",
          Storage: "128GB, 256GB",
          Brand: "Google",
          Display: "6.7-inch OLED, 120Hz",
          Capacity: "128GB, 256GB",
          Chip: "Google Tensor",
          CameraandVideo: "50MP wide, 12MP ultra-wide, 48MP telephoto",
          FrontCamera: "11.1MP",
          BatteryLife: "Up to 24 hours",
          IntheBox: "Pixel 6 Pro, USB-C to USB-C cable, Quick Start Guide",
          Height: "163.9 mm",
          Width: "75.9 mm",
          Weight: "210 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 10,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_5_1.jpg?v=1697644653",
      title: "Sony Xperia 1 III 256GB Frosted Black",
      licontent: "10 sold in the last hour",
      lititle: "40 people are watching",
      liparaone: "12MP triple camera system with ZEISS optics.",
      liparatwo: "4500mAh battery with USB Power Delivery.",
      liparathree: "4K OLED display with 120Hz refresh rate.",
      reviewcount: 130,
      ratingcount: 4.5,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_22.jpg?v=1699289848",
      deliverytime: 6,
      sku: "SX1-III-256",
      vendor: "Sony",
      category: "Featured Products, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 94999,
      availability: "In Stock",
      description:
        "Sony Xperia 1 III offers a 4K HDR OLED display and professional-grade camera features for photo and video enthusiasts.",
      addinfo: "Includes Sony headphones and a protective case.",
      shippingandreturn: "Complimentary shipping and returns within 30 days.",
      reviews: "Superb display quality and camera performance.",
      workwonderswithease: "Ideal for media consumption and content creation.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_23.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_24.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_25.jpg?v=1699289847",
      productsupremequality:
        "Built with durable materials and high-quality display.",
      addtinalinfo: [
        {
          Color: "Frosted Black, Frosted Purple",
          ProductType: "New, Renewed",
          Storage: "256GB",
          Brand: "Sony",
          Display: "6.5-inch 4K HDR OLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo: "12MP triple rear cameras with 4K HDR recording",
          FrontCamera: "8MP",
          BatteryLife: "Up to 2 days",
          IntheBox: "Xperia 1 III, USB-C Cable, Headphones, Case",
          Height: "165.1 mm",
          Width: "71.2 mm",
          Weight: "186 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 20,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_6_1.jpg?v=1697644653",
      title: "Xiaomi Mi 11 Ultra 256GB Ceramic White",
      licontent: "20 sold in the last hour",
      lititle: "25 people are watching",
      liparaone: "50MP triple camera with 120x zoom.",
      liparatwo: "5000mAh battery with 67W fast charging.",
      liparathree: "6.81-inch AMOLED display with 120Hz refresh rate.",
      reviewcount: 190,
      ratingcount: 4.7,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_26.jpg?v=1699289848",
      deliverytime: 3,
      sku: "XM-M11U-256",
      vendor: "Xiaomi",
      category: "Best Selling, Featured Products",
      tags: "Smart Phones & Tablets",
      price: 79999,
      availability: "In Stock",
      description:
        "Xiaomi Mi 11 Ultra features a stunning AMOLED display, powerful camera system, and fast charging capabilities.",
      addinfo: "Includes a protective case and charging pad.",
      shippingandreturn: "Free shipping and easy returns within 15 days.",
      reviews: "Excellent camera performance and fast charging capabilities.",
      workwonderswithease: "Handles gaming and intensive tasks effortlessly.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_27.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_28.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_29.jpg?v=1699289847",
      productsupremequality:
        "Features high-quality ceramic back and durable build.",
      addtinalinfo: [
        {
          Color: "Ceramic White, Ceramic Black",
          ProductType: "New, Renewed",
          Storage: "256GB",
          Brand: "Xiaomi",
          Display: "6.81-inch AMOLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo: "50MP main, 48MP ultra-wide, 48MP telephoto",
          FrontCamera: "20MP",
          BatteryLife: "Up to 12 hours",
          IntheBox: "Mi 11 Ultra, Charging Pad, USB-C Cable, Case",
          Height: "164.3 mm",
          Width: "74.6 mm",
          Weight: "234 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 5,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_7_1.jpg?v=1697644653",
      title: "Oppo Find X3 Pro 256GB Gloss Black",
      licontent: "5 sold in the last hour",
      lititle: "35 people are watching",
      liparaone: "50MP quad camera with 5x hybrid zoom.",
      liparatwo: "4500mAh battery with 65W SuperVOOC 2.0.",
      liparathree: "6.7-inch AMOLED display with 120Hz refresh rate.",
      reviewcount: 140,
      ratingcount: 4.6,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_30.jpg?v=1699289848",
      deliverytime: 4,
      sku: "OP-FX3-256",
      vendor: "Oppo",
      category: "New Arrivals, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 84999,
      availability: "In Stock",
      description:
        "Oppo Find X3 Pro delivers an outstanding display and camera performance with advanced charging technology.",
      addinfo: "Includes a premium case and screen protector.",
      shippingandreturn: "Free shipping and 14-day return policy.",
      reviews: "Great camera setup and fast charging features.",
      workwonderswithease:
        "Efficiently handles high-performance tasks and gaming.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_31.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_32.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_33.jpg?v=1699289847",
      productsupremequality:
        "Elegant design with a sturdy build and high-quality materials.",
      addtinalinfo: [
        {
          Color: "Gloss Black, Gloss White",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Oppo",
          Display: "6.7-inch AMOLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo:
            "50MP main, 50MP ultra-wide, 13MP telephoto, 3MP microlens",
          FrontCamera: "32MP",
          BatteryLife: "Up to 8 hours",
          IntheBox: "Find X3 Pro, USB-C Cable, SuperVOOC Adapter, Case",
          Height: "163.6 mm",
          Width: "74.0 mm",
          Weight: "196 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 18,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_8_1.jpg?v=1697644653",
      title: "Huawei P40 Pro 256GB Silver Frost",
      licontent: "18 sold in the last hour",
      lititle: "28 people are watching",
      liparaone: "50MP Ultra Vision camera with RYYB sensor.",
      liparatwo: "4200mAh battery with 40W SuperCharge.",
      liparathree: "6.58-inch OLED display with 90Hz refresh rate.",
      reviewcount: 170,
      ratingcount: 4.7,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_34.jpg?v=1699289848",
      deliverytime: 5,
      sku: "HW-P40-256",
      vendor: "Huawei",
      category: "Featured Products, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 79999,
      availability: "In Stock",
      description:
        "Huawei P40 Pro offers a stunning OLED display and powerful camera system with advanced AI features.",
      addinfo: "Includes a premium leather case and fast charger.",
      shippingandreturn: "Free shipping and 14-day return policy.",
      reviews: "Excellent camera performance with great batterylife.",
      workwonderswithease: "Ideal for photography and media consumption.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_35.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_36.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_37.jpg?v=1699289847",
      productsupremequality: "High-quality build with an elegant design.",
      addtinalinfo: [
        {
          Color: "Silver Frost, Black, Deep Sea Blue",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Huawei",
          Display: "6.58-inch OLED, 90Hz",
          Capacity: "256GB",
          Chip: "Kirin 990 5G",
          CameraandVideo: "50MP main, 40MP ultra-wide, 12MP telephoto",
          FrontCamera: "32MP",
          BatteryLife: "Up to 20 hours",
          IntheBox: "P40 Pro, USB-C Cable, SuperCharge Adapter, Case",
          Height: "158.2 mm",
          Width: "72.6 mm",
          Weight: "209 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 12,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_9_1.jpg?v=1697644653",
      title: "Realme GT 2 Pro 256GB Steel Blue",
      licontent: "12 sold in the last hour",
      lititle: "22 people are watching",
      liparaone: "50MP triple camera with ultrawide lens.",
      liparatwo: "5000mAh battery with 65W SuperDart charging.",
      liparathree: "6.7-inch AMOLED display with 120Hz refresh rate.",
      reviewcount: 200,
      ratingcount: 4.6,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_38.jpg?v=1699289848",
      deliverytime: 4,
      sku: "RM-GT2-256",
      vendor: "Realme",
      category: "Best Selling, Featured Products",
      tags: "Smart Phones & Tablets",
      price: 69999,
      availability: "In Stock",
      description:
        "Realme GT 2 Pro features a high-refresh-rate display and powerful camera setup at an affordable price.",
      addinfo: "Includes a protective case and fast charger.",
      shippingandreturn: "Free shipping and 14-day return policy.",
      reviews: "Excellent performance and great value for money.",
      workwonderswithease: "Handles heavy tasks and gaming with ease.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_39.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_40.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_41.jpg?v=1699289847",
      productsupremequality:
        "Features an innovative design and high-quality materials.",
      addtinalinfo: [
        {
          Color: "Steel Blue, Titanium Gray, Paper White",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Realme",
          Display: "6.7-inch AMOLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 8 Gen 1",
          CameraandVideo: "50MP main, 50MP ultra-wide, 3MP macro",
          FrontCamera: "32MP",
          BatteryLife: "Up to 10 hours",
          IntheBox: "GT 2 Pro, USB-C Cable, SuperDart Charger, Case",
          Height: "163.2 mm",
          Width: "75.8 mm",
          Weight: "189 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 22,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_10_1.jpg?v=1697644653",
      title: "Asus ROG Phone 5 256GB Storm White",
      licontent: "22 sold in the last hour",
      lititle: "32 people are watching",
      liparaone: "64MP triple camera with customizable AirTriggers.",
      liparatwo: "6000mAh battery with 65W HyperCharge.",
      liparathree: "6.78-inch AMOLED display with 144Hz refresh rate.",
      reviewcount: 220,
      ratingcount: 4.9,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_42.jpg?v=1699289848",
      deliverytime: 7,
      sku: "AS-ROG5-256",
      vendor: "Asus",
      category: "Featured Products, New Arrivals",
      tags: "Smart Phones & Tablets",
      price: 99999,
      availability: "In Stock",
      description:
        "Asus ROG Phone 5 offers an unparalleled gaming experience with its high-refresh-rate display and massive battery.",
      addinfo: "Includes a gaming case and AeroActive Cooler.",
      shippingandreturn: "Free shipping and easy returns within 15 days.",
      reviews:
        "The ultimate gaming phone with top-notch performance and features.",
      workwonderswithease:
        "Handles intensive gaming and multitasking with ease.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_43.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_44.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_45.jpg?v=1699289847",
      productsupremequality:
        "Engineered for gamers with a robust build and advanced cooling.",
      addtinalinfo: [
        {
          Color: "Storm White, Phantom Black",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Asus",
          Display: "6.78-inch AMOLED, 144Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo: "64MP main, 13MP ultra-wide, 5MP macro",
          FrontCamera: "24MP",
          BatteryLife: "Up to 12 hours",
          IntheBox: "ROG Phone 5, AeroActive Cooler, USB-C Cable, Case",
          Height: "172.8 mm",
          Width: "77.3 mm",
          Weight: "238 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
  ];
  let onsaledata;
  try {
    for (let e of specificdata) {
      onsaledata = new product(e);
      await onsaledata.save();
      let newarray = new onsaleproducts({
        _id: onsaledata._id,
        price: e.price,
        imgurl: e.imgurl,
        discounttag: e.discounttag,
        reviewcount: e.reviewcount,
        ratingcount: e.ratingcount,
        content: e.title,
      });
      await newarray.save();
    }
    const homedata = new HomeProfile({
      largecard: [
        {
          name: "Washig Machine",
          imageUrl:
            "https://demo-morata.myshopify.com/cdn/shop/files/banner_2_2.png?v=1700121262&width=2000",
          para: "Washn Machine kmlmlml;m",
          buttontext: "Get No",
        },
        {
          name: "Sunil",
          imageUrl:
            "https://demo-morata.myshopify.com/cdn/shop/files/banner_2_3.png?v=1700121262&width=2000",
          para: "Samsujjkbjv",
          buttontext: "Get No",
        },
        {
          name: "Sunil",
          imageUrl:
            "https://demo-morata.myshopify.com/cdn/shop/files/banner_2_1.png?v=1700121262&width=2000",
          para: "Samsujjkbjv",
          buttontext: "Get No",
        },
      ],
      cards: [
        {
          products: "featured Products",
          productsname: "Lapopot, Tablet Accessories ",
          imageUrl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_1.png?v=1700109332&width=2000",
          para: "Samsujjkbjv",
        },
        {
          products: "featured Products",
          productsname: "Lapopot, Tablet Accessories ",
          imageUrl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_2.png?v=1700109332&width=2000",
          para: "Samsujjkbjv",
        },
        {
          products: "featured Products",
          productsname: "Lapopot, Tablet Accessories ",
          imageUrl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_3.png?v=1700109332&width=2000",
          para: "Samsujjkbjv",
        },
      ],
      topdeal: [
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/products/products_5_1.jpg?v=1697644653",
          title: "Apple iPhone 11 Pro 256GB Space Gray – Unlocked",
          price: 200,
          pricestriken: 210,
          Reviewcount: 5,
          liitem: "screen time 24hrs",
          liitemOne: "Os 14 Version",
          liitemTwo: "product length 9.7cm",
          soldnumber: 85,
          discount: 5,
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/products/products_7_4.jpg?v=1697644677",
          title: "Apple iPhone 13 Pro Max 128GB – Unlocked  ( with 3D, Video )",
          price: 32000,
          pricestriken: 41210,
          Reviewcount: 2,
          liitem: "Fastest Speed",
          liitemOne: "Os 19 Version",
          liitemTwo: "Valued produxt",
          soldnumber: 60,
          discount: 10,
        },
      ],
      fresharrivals: [
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_4.png?v=1700194615&width=2000",
          fresharrivals: "New Arrivals in ncjkndcndnnkldn nklndklnm lknmkl",
          content: "Sketch alumninjk producbj dnknkld nnksank",
          title: "Sale 20% Off",
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_5.png?v=1700194615&width=2000",
          fresharrivals: "New Arrivals in saving 30% nklndklnm lknmkl",
          content: "Great  alumninjk producbj dnknkld nnksank",
          title: "New Arrivals",
        },
      ],
      excitingdeals: [
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_6.png?v=1700194616&width=2000",
          fresharrivals: "Top Deals Pizza",
          content: "Charades Sprouts,kmlk,topinfd",
          title: "Discover Now",
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/2_7.png?v=1700194615&width=2000",
          fresharrivals: "Top Electronic  Deals",
          content: "Laptops,Compiutns,Screens",
          title: "Discover Now",
        },
      ],
      shopbycategory: [
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/coll_2_1.png?v=1700206738&width=2000",
          Category: "Home Entertainment",
          liparaone: "Bags and Co",
          liparatwo: "Accessories",
          liparathree: "Clothing",
          liparafour: "Maternity",
          liparafive: "Shoes",
          liparasix: "Sports wear",
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/coll_2_2.png?v=1700206738&width=2000",
          Category: "Home Entertainment",
          liparaone: "Bags and Co",
          liparatwo: "Accessories",
          liparathree: "Clothing",
          liparafour: "Maternity",
          liparafive: "Shoes",
          liparasix: "Sports wear",
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/coll_2_3.png?v=1700206738&width=2000",
          Category: "Home Entertainment",
          liparaone: "Bags and Co",
          liparatwo: "Accessories",
          liparathree: "Clothing",
          liparafour: "Maternity",
          liparafive: "Shoes",
          liparasix: "Sports wear",
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/coll_2_4.png?v=1700206738&width=2000",
          Category: "Home Entertainment",
          liparaone: "Bags and Co",
          liparatwo: "Accessories",
          liparathree: "Clothing",
          liparafour: "Maternity",
          liparafive: "Shoes",
          liparasix: "Sports wear",
        },
        {
          imgurl:
            "https://demo-morata.myshopify.com/cdn/shop/files/coll_2_5.png?v=1700206738&width=2000",
          Category: "Home Entertainment",
          liparaone: "Bags and Co",
          liparatwo: "Accessories",
          liparathree: "Clothing",
          liparafour: "Maternity",
          liparafive: "Shoes",
          liparasix: "Sports wear",
        },
      ],
    });
    await homedata.save();
  } catch (error) {
    console.log(error);
  }

  const productx = [
    {
      discounttag: 15,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      title: "Dell XPS 15 9510 16GB RAM 512GB SSD",
      licontent: "30 sold in the last hour",
      lititle: "40 people are watching",
      liparaone: "15.6-inch 4K UHD Display",
      liparatwo: "Intel Core i7-11800H, NVIDIA GeForce RTX 3050",
      liparathree: "16GB RAM, 512GB SSD",
      reviewcount: 320,
      ratingcount: 4.7,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 5,
      sku: "DL-XPS-15-512",
      vendor: "Dell",
      category: "Laptops, Featured Products",
      tags: "High Performance, Gaming Laptops",
      price: 149999,
      availability: "In Stock",
      description:
        "The Dell XPS 15 combines power and portability with a stunning 4K UHD display, fast processing, and ample storage, ideal for professionals and gamers alike.",
      addinfo: "Includes a 1-year warranty and accidental damage protection.",
      shippingandreturn:
        "Free shipping within 3 to 7 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent build quality and performance. Ideal for both work and gaming.",
      workwonderswithease:
        "Handles demanding tasks effortlessly, from video editing to gaming, with its powerful CPU and GPU.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Space Black, Silver, Red",
        ProductType: "New, Renewed, Refurbished, Used",
        Storage: "64GB, 512GB, 2TB",
        Brand: "Dell",
        Display: "15.6-inch 4K UHD",
        Capacity: "512GB SSD",
        Chip: "Intel Core i7-11800H",
        CameraandVideo: "720p HD Webcam",
        FrontCamera: "720p HD",
        BatteryLife: "Up to 8 hours",
        IntheBox: "Laptop, Charger, Manual",
        Height: "0.73 inches",
        Width: "13.57 inches",
        Weight: "4.3 pounds",
        MobileNetwork: "Wi-Fi 6",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 7 business days",
        litwo: "In-store collection available within 3 to 7 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 25,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRauwnjqw2nUUHpNAANOacWxv4NXGcGdxQ3Xw&s",
      title: "Apple Watch Series 7 GPS 45mm",
      licontent: "15 sold in the last hour",
      lititle: "50 people are watching",
      liparaone: "Always-On Retina display",
      liparatwo: "Blood Oxygen and ECG Apps",
      liparathree: "45mm Case, GPS Model",
      reviewcount: 290,
      ratingcount: 4.6,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 2,
      sku: "AW-S7-45MM",
      vendor: "Apple",
      category: "Wearables, Featured Products",
      tags: "Smartwatch, Fitness",
      price: 39999,
      availability: "In Stock",
      description:
        "The Apple Watch Series 7 features a larger display and advanced health features like blood oxygen monitoring and ECG. It's perfect for staying connected and healthy.",
      addinfo: "Includes 1-year warranty and AppleCare+ optional.",
      shippingandreturn:
        "Free shipping within 2 to 4 business days. Return within 30 days for a full refund.",
      reviews:
        "The larger display is amazing, and the health features are very useful.",
      workwonderswithease:
        "Tracks your fitness and health metrics accurately, with a long-lasting battery.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Midnight, Starlight, Green",
        ProductType: "New, Refurbished, Used",
        Band: "Sport Band, Solo Loop, Braided Solo Loop",
        Display: "Always-On Retina",
        Chip: "S7 with 64-bit dual-core processor",
        CameraandVideo: "No Camera",
        BatteryLife: "Up to 18 hours",
        IntheBox: "Apple Watch Series 7, Magnetic Charger to USB-C Cable",
        Height: "1.77 inches (45 mm)",
        Width: "1.53 inches (39 mm)",
        Weight: "1.4 ounces (39.9 grams)",
        MobileNetwork: "GPS",
      },
      shipping: {
        lione: "Complimentary ground shipping within 2 to 4 business days",
        litwo: "In-store collection available within 2 to 4 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 30,
      imgurl:
        "https://5.imimg.com/data5/CK/UT/HU/SELLER-11828670/sony-svs13118gnb-notebook-pc-laptop.jpg",
      title: "Sony WF-1000XM4 Wireless Earbuds",
      licontent: "40 sold in the last hour",
      lititle: "60 people are watching",
      liparaone: "Industry-Leading Noise Canceling",
      liparatwo: "Up to 24 Hours of Battery Life with Case",
      liparathree: "IPX4 Water Resistance",
      reviewcount: 670,
      ratingcount: 4.9,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 3,
      sku: "SONY-WF1000XM4",
      vendor: "Sony",
      category: "Audio, Featured Products",
      tags: "Wireless, Noise-Canceling",
      price: 19999,
      availability: "In Stock",
      description:
        "The Sony WF-1000XM4 earbuds offer exceptional sound quality with advanced noise-canceling technology, perfect for music lovers and frequent travelers.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Amazing sound quality and noise cancelation. They fit perfectly and are very comfortable.",
      workwonderswithease:
        "Provides an immersive audio experience with rich bass and clear treble, blocking out unwanted noise.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Black, Silver",
        ProductType: "New, Refurbished, Used",
        BatteryLife: "Up to 24 hours with charging case",
        Brand: "Sony",
        Connectivity: "Bluetooth 5.2",
        NoiseCancelation: "Advanced Noise Cancelation",
        Charging: "Wireless Charging",
        IntheBox: "Earbuds, Charging Case, USB-C Charging Cable, Ear Tips",
        Weight: "7.3 grams per earbud",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 18,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwvhgJA4wsFwlwNSSm23O8bfCBq7wLdq1WEQ&s",
      title: "HP Spectre x360 14 2-in-1 Laptop",
      licontent: "20 sold in the last hour",
      lititle: "25 people are watching",
      liparaone: "13.5-inch OLED Display",
      liparatwo: "Intel Core i7, 16GB RAM, 1TB SSD",
      liparathree: "Convertible Design",
      reviewcount: 400,
      ratingcount: 4.8,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 4,
      sku: "HP-SPECTRE-X360",
      vendor: "HP",
      category: "Laptops, Featured Products",
      tags: "Convertible, High Performance",
      price: 129999,
      availability: "In Stock",
      description:
        "The HP Spectre x360 offers a versatile 2-in-1 design with a vibrant OLED display and powerful internals, perfect for productivity and entertainment.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 4 to 6 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent display and performance. The 2-in-1 design is very useful.",
      workwonderswithease:
        "Transforms between laptop and tablet modes with ease, featuring a stunning OLED display.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Nightfall Black, Natural Silver",
        ProductType: "New, Renewed, Refurbished",
        Storage: "1TB SSD",
        Brand: "HP",
        Display: "13.5-inch OLED",
        Capacity: "16GB RAM",
        Chip: "Intel Core i7",
        CameraandVideo: "720p HD Webcam",
        FrontCamera: "Yes",
        BatteryLife: "Up to 10 hours",
        IntheBox: "Laptop, Charger, Pen",
        Height: "0.67 inches",
        Width: "12.02 inches",
        Weight: "3.0 pounds",
        MobileNetwork: "Wi-Fi 6",
      },
      shipping: {
        lione: "Complimentary ground shipping within 4 to 6 business days",
        litwo: "In-store collection available within 4 to 6 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 20,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKfL37lWbp4ddETK2UTGPt-mmBmWpkwdzA2g&s",
      title: "Samsung Galaxy Tab S8 Ultra",
      licontent: "10 sold in the last hour",
      lititle: "35 people are watching",
      liparaone: "14.6-inch Super AMOLED Display",
      liparatwo: "Qualcomm Snapdragon 8 Gen 1, 12GB RAM",
      liparathree: "256GB Storage",
      reviewcount: 250,
      ratingcount: 4.9,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 5,
      sku: "SAMSUNG-TAB-S8-ULTRA",
      vendor: "Samsung",
      category: "Tablets, Featured Products",
      tags: "High Performance, Productivity",
      price: 84999,
      availability: "In Stock",
      description:
        "The Samsung Galaxy Tab S8 Ultra is a high-end tablet featuring a large Super AMOLED display and powerful internals, ideal for productivity and multimedia.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 5 to 7 business days. Return within 30 days for a full refund.",
      reviews:
        "The Super AMOLED display is fantastic, and the performance is top-notch.",
      workwonderswithease:
        "Handles all tasks with ease, from video streaming to productivity apps, with its powerful processor and large display.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Graphite, Silver",
        ProductType: "New, Refurbished, Used",
        Storage: "256GB",
        Brand: "Samsung",
        Display: "14.6-inch Super AMOLED",
        Capacity: "12GB RAM",
        Chip: "Qualcomm Snapdragon 8 Gen 1",
        CameraandVideo: "13MP Rear, 6MP Front",
        FrontCamera: "6MP Ultra Wide",
        BatteryLife: "Up to 14 hours",
        IntheBox: "Tablet, S Pen, Charger, USB-C Cable",
        Height: "12.2 inches",
        Width: "8.2 inches",
        Weight: "1.6 pounds",
        MobileNetwork: "Wi-Fi 6",
      },
      shipping: {
        lione: "Complimentary ground shipping within 5 to 7 business days",
        litwo: "In-store collection available within 5 to 7 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 22,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2Mb44dxDnjCSxSmjKlOK5icupXGYEXERfDA&s",
      title: "Google Pixel 7 Pro",
      licontent: "50 sold in the last hour",
      lititle: "75 people are watching",
      liparaone: "6.7-inch OLED Display",
      liparatwo: "Google Tensor Processor, 12GB RAM",
      liparathree: "128GB Storage",
      reviewcount: 540,
      ratingcount: 4.8,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 3,
      sku: "GOOGLE-PIXEL-7-PRO",
      vendor: "Google",
      category: "Phones, Featured Products",
      tags: "Smartphone, High Performance",
      price: 89999,
      availability: "In Stock",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      description:
        "The Google Pixel 7 Pro offers a stunning OLED display and powerful Tensor processor, ideal for photography and performance.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent camera quality and smooth performance. The OLED display is brilliant.",
      workwonderswithease:
        "Delivers exceptional performance and camera capabilities with its advanced Tensor processor.",
      imgone: "https://example.com/images/phone1-side.jpg",
      imgtwo: "https://example.com/images/phone1-back.jpg",
      imgthree: "https://example.com/images/phone1-front.jpg",
      additionalinfo: {
        Color: "Obsidian, Snow, Hazel",
        ProductType: "New, Refurbished, Used",
        Storage: "128GB",
        Brand: "Google",
        Display: "6.7-inch OLED",
        Capacity: "12GB RAM",
        Chip: "Google Tensor",
        CameraandVideo: "50MP Rear, 11MP Front",
        FrontCamera: "11MP Ultra Wide",
        BatteryLife: "Up to 24 hours",
        IntheBox: "Phone, Charger, USB-C Cable, Quick Start Guide",
        Height: "6.8 inches",
        Width: "3.0 inches",
        Weight: "7.2 ounces",
        MobileNetwork: "5G",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 10,
      imgurl:
        "https://cdn1.smartprix.com/rx-i4TvKpBil-w1200-h1200/4TvKpBil.jpg",
      title: "LG UltraWide 34-inch Monitor",
      licontent: "25 sold in the last hour",
      lititle: "40 people are watching",
      liparaone: "34-inch Curved UltraWide Display",
      liparatwo: "3440 x 1440 Resolution, 60Hz",
      liparathree: "HDR10 Support",
      reviewcount: 180,
      ratingcount: 4.6,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 4,
      sku: "LG-ULTRAWIDE-34",
      vendor: "LG",
      category: "Monitors, Featured Products",
      tags: "UltraWide, High Resolution",
      price: 59999,
      availability: "In Stock",
      description:
        "The LG UltraWide monitor offers a vast curved display with high resolution, perfect for multitasking and immersive gaming.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 4 to 6 business days. Return within 30 days for a full refund.",
      reviews:
        "Fantastic screen for gaming and productivity. The curve makes it very immersive.",
      workwonderswithease:
        "Enhances your productivity and gaming experience with its wide and curved display.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Black",
        ProductType: "New",
        Display: "34-inch Curved UltraWide",
        Resolution: "3440 x 1440",
        RefreshRate: "60Hz",
        HDR: "HDR10",
        Ports: "HDMI, DisplayPort, USB-C",
        IntheBox: "Monitor, Stand, Power Cable, HDMI Cable",
        Height: "15.5 inches",
        Width: "32.5 inches",
        Weight: "16.5 pounds",
        MobileNetwork: "None",
      },
      shipping: {
        lione: "Complimentary ground shipping within 4 to 6 business days",
        litwo: "In-store collection available within 4 to 6 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 12,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeVz9x4T8Yp0c1i9IUFExKj7X_MY-738PO9g&s",
      title: "Logitech MX Mechanical Keyboard",
      licontent: "12 sold in the last hour",
      lititle: "15 people are watching",
      liparaone: "Mechanical Switches",
      liparatwo: "Backlit Keys, USB-C Charging",
      liparathree: "Multi-Device Connectivity",
      reviewcount: 110,
      ratingcount: 4.5,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 3,
      sku: "LOGITECH-MX-MECH",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      vendor: "Logitech",
      category: "Keyboards, Featured Products",
      tags: "Mechanical, Backlit",
      price: 11999,
      availability: "In Stock",
      description:
        "The Logitech MX Mechanical Keyboard offers a premium typing experience with mechanical switches and customizable backlighting.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Great typing experience with solid build quality. The backlighting is a nice touch.",
      workwonderswithease:
        "Offers a satisfying typing experience with tactile feedback and customizable lighting.",
      imgone: "https://example.com/images/keyboard1-side.jpg",
      imgtwo: "https://example.com/images/keyboard1-back.jpg",
      imgthree: "https://example.com/images/keyboard1-front.jpg",
      additionalinfo: {
        Color: "Gray",
        ProductType: "New",
        SwitchType: "Mechanical",
        Connectivity: "Bluetooth, USB-C",
        Backlighting: "Yes",
        IntheBox: "Keyboard, USB-C Cable, Documentation",
        Height: "0.9 inches",
        Width: "17.6 inches",
        Weight: "1.6 pounds",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 35,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQib3mOqRiENAsnX0mFa59AAOWi7z5gW_86hQ&s",
      title: "Acer Predator X34 Curved Monitor",
      licontent: "45 sold in the last hour",
      lititle: "60 people are watching",
      liparaone: "34-inch WQHD Curved Display",
      liparatwo: "144Hz Refresh Rate, G-SYNC Compatible",
      liparathree: "HDR10 Support",
      reviewcount: 310,
      ratingcount: 4.7,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 5,
      sku: "ACER-PREDATOR-X34",
      vendor: "Acer",
      category: "Monitors, Featured Products",
      tags: "Gaming, High Performance",
      price: 74999,
      availability: "In Stock",
      description:
        "The Acer Predator X34 offers a high refresh rate and G-SYNC compatibility, providing a smooth and immersive gaming experience.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 5 to 7 business days. Return within 30 days for a full refund.",
      reviews:
        "Amazing gaming monitor with excellent refresh rate and G-SYNC support.",
      workwonderswithease:
        "Enhances gaming experience with its high refresh rate and curved display.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Black",
        ProductType: "New",
        Display: "34-inch WQHD Curved",
        Resolution: "3440 x 1440",
        RefreshRate: "144Hz",
        HDR: "HDR10",
        Ports: "HDMI, DisplayPort",
        IntheBox: "Monitor, Stand, Power Cable, HDMI Cable",
        Height: "15.5 inches",
        Width: "32.5 inches",
        Weight: "18.3 pounds",
        MobileNetwork: "None",
      },
      shipping: {
        lione: "Complimentary ground shipping within 5 to 7 business days",
        litwo: "In-store collection available within 5 to 7 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 8,
      imgurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9RpAUhT3_CxsIKd-yX56dDbk2aCEgv6ibsg&s",
      title: "Bose SoundLink Revolve+ Bluetooth Speaker",
      licontent: "20 sold in the last hour",
      lititle: "30 people are watching",
      liparaone: "360-Degree Sound",
      liparatwo: "Up to 16 Hours of Battery Life",
      liparathree: "Water Resistant",
      reviewcount: 220,
      ratingcount: 4.6,
      broadimg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU3man-dxCnAfqC9Ftak2-rlDA3_XsRrHNpA&s",
      deliverytime: 3,
      sku: "BOSE-SOUNDLINK-REVOLVE",
      vendor: "Bose",
      category: "Audio, Featured Products",
      tags: "Portable, High Quality",
      price: 19999,
      availability: "In Stock",
      description:
        "The Bose SoundLink Revolve+ delivers 360-degree sound with long battery life, ideal for enjoying music at home or on the go.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent sound quality and build. The 360-degree feature is great for parties.",
      workwonderswithease:
        "Provides rich and immersive sound experience with its unique 360-degree design.",
      imgone:
        "https://epe.brightspotcdn.com/dims4/default/b949d41/2147483647/strip/true/crop/640x434+0+3/resize/840x570!/quality/90/?url=https%3A%2F%2Fepe-brightspot.s3.us-east-1.amazonaws.com%2Fa4%2F87%2Fb482f87d9483c45a24cf01feef34%2F12-chromebooks-maryland-school-6400.jpg",
      imgtwo:
        "https://www.reliancedigital.in/wp-content/uploads/2017/11/laptop_college.jpg",
      imgthree:
        "https://www.shutterstock.com/shutterstock/photos/2330237605/display_1500/stock-photo-happy-international-students-friends-sitting-at-desk-in-coworking-space-and-using-laptop-making-2330237605.jpg",
      additionalinfo: {
        Color: "Triple Black, Lux Gray",
        ProductType: "New",
        Connectivity: "Bluetooth",
        BatteryLife: "Up to 16 hours",
        WaterResistance: "IPX4",
        IntheBox: "Speaker, USB Charging Cable, AC Power Adapter",
        Height: "7.5 inches",
        Width: "4.1 inches",
        Weight: "2.0 pounds",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
  ];

  for (let e of productx) {
    let lapdata = new laptopproduct(e);
    let savedLapdata = await lapdata.save();

    let news = new onsalelap({
      _id: savedLapdata._id,
      price: e.price,
      imgurl: e.imgurl,
      discounttag: e.discounttag,
      reviewcount: e.reviewcount,
      ratingcount: e.ratingcount,
      content: e.title,
    });

    await news.save();
  }

  const fullproducts = [
    {
      discounttag: 20,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_1_1.jpg?v=1697644653",
      title: "Samsung Galaxy S21 Ultra 5G 128GB Phantom Black",
      licontent: "20 sold in the last hour",
      lititle: "25 people are watching",
      liparaone: "108MP Camera with 100x Space Zoom.",
      liparatwo: "5000mAh Battery with Fast Charging.",
      liparathree: "12GB RAM, 128GB Storage, Exynos 2100.",
      reviewcount: 250,
      ratingcount: 4.8,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_5.jpg?v=1699289848",
      deliverytime: 3,
      sku: "SG-ULTRA-128",
      vendor: "Samsung",
      category: "Best Selling, Featured Products",
      tags: "Smart Phones & Tablets",
      price: 99999,
      availability: "In Stock",
      description:
        "Samsung Galaxy S21 Ultra comes with a 108MP camera, 8K video recording, and a dynamic AMOLED 2X display. It's a powerhouse for those who demand the best from their smartphone.",
      addinfo:
        "Includes Samsung Care+ for extended warranty and accidental damage coverage.",
      shippingandreturn:
        "Complimentary shipping within 1 to 5 business days. Next-day delivery options are available.",
      reviews: "Amazing performance and camera quality. Worth every penny!",
      workwonderswithease:
        "Handles intensive tasks and multitasking with ease thanks to the Exynos 2100.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_2.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_3.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_4.jpg?v=1699289847",
      productsupremequality:
        "Top-tier build quality with Gorilla Glass Victus and an aluminum frame.",
      addtinalinfo: [
        {
          Color: "Space Black, Silver, Red",
          ProductType: "New, Renewed, Refurbished, Used",
          Storage: "64GB, 512GB, 2TB",
          Brand: "Apple",
          Display: "10.9‑inch Liquid Retina display with True Tone",
          Capacity: "128GB, 256GB, 512GB",
          Chip: "Apple M1 with 8-core CPU, 8-core GPU",
          CameraandVideo: "12MP – 4K Video",
          FrontCamera:
            "12MP Ultra Wide frontcamera with Center Stage and Smart HDR 3",
          BatteryLife:
            "Up to 10 hours on Wi‑Fi, Up to 9 hours using cellular data network",
          IntheBox:
            "iPad Air, USB-C Charge Cable (1 meter), 20W USB-C Power Adapter",
          Height: "9.74 inches (247.6 mm)",
          Width: "7.02 inches (178.5 mm)",
          Weight:
            "1.0 pound (458 grams) Wi-Fi model; 1.02 pounds (462 grams) Wi-Fi",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 15,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_2_1.jpg?v=1697644653",
      title: "Apple iPhone 13 Pro Max 256GB Sierra Blue",
      licontent: "15 sold in the last hour",
      lititle: "30 people are watching",
      liparaone:
        "ProMotion technology with adaptive refresh rates up to 120Hz.",
      liparatwo: "A15 Bionic chip for lightning-fast performance.",
      liparathree: "12MP TrueDepth frontcamera with Night mode.",
      reviewcount: 180,
      ratingcount: 4.7,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_10.jpg?v=1699289848",
      deliverytime: 2,
      sku: "IP-13PM-256",
      vendor: "Apple",
      category: "Best Selling, New Arrivals",
      tags: "Smart Phones & Tablets",
      price: 109999,
      availability: "In Stock",
      description:
        "iPhone 13 Pro Max features a Super Retina XDR display and the most advanced camera system ever on an iPhone.",
      addinfo: "Includes one year of Apple TV+ and AppleCare+.",
      shippingandreturn: "Free shipping and returns within 30 days.",
      reviews: "The best iPhone yet, with stunning display and performance.",
      workwonderswithease:
        "Effortlessly handles heavy multitasking with the A15 Bionic chip.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_11.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_12.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_13.jpg?v=1699289847",
      productsupremequality:
        "Built with surgical-grade stainless steel and Ceramic Shield.",
      addtinalinfo: [
        {
          Color: "Sierra Blue, Graphite, Gold, Silver",
          ProductType: "New, Renewed, Refurbished, Used",
          Storage: "128GB, 256GB, 512GB, 1TB",
          Brand: "Apple",
          Display: "6.7-inch Super Retina XDR display",
          Capacity: "256GB, 512GB, 1TB",
          Chip: "A15 Bionic",
          CameraandVideo:
            "12MP Ultra Wide, Wide, and Telephoto cameras, 4K Dolby Vision HDR recording",
          FrontCamera: "12MP TrueDepth camera",
          BatteryLife: "Up to 28 hours talk time",
          IntheBox:
            "iPhone 13 Pro Max, USB-C to Lightning Cable, Documentation",
          Height: "160.8 mm",
          Width: "78.1 mm",
          Weight: "238 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 25,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_3_1.jpg?v=1697644653",
      title: "OnePlus 9 Pro 5G 128GB Pine Green",
      licontent: "25 sold in the last hour",
      lititle: "20 people are watching",
      liparaone: "48MP Quad Camera with Hasselblad Color Calibration.",
      liparatwo: "4500mAh Battery with Warp Charge 65T.",
      liparathree: "120Hz Fluid Display with LTPO technology.",
      reviewcount: 210,
      ratingcount: 4.6,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_14.jpg?v=1699289848",
      deliverytime: 4,
      sku: "OP-9P-128",
      vendor: "OnePlus",
      category: "New Arrivals, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 69999,
      availability: "In Stock",
      description:
        "OnePlus 9 Pro comes with a state-of-the-art 120Hz Fluid Display and a 48MP quad-camera setup co-developed with Hasselblad.",
      addinfo: "Includes Warp Charge 65T and a case.",
      shippingandreturn: "Free shipping and 14-day returns policy.",
      reviews:
        "The camera quality is top-notch, and the fast charging is incredibly convenient.",
      workwonderswithease: "Handles gaming and multitasking with ease.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_15.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_16.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_17.jpg?v=1699289847",
      productsupremequality:
        "Premium build quality with Gorilla Glass 5 front and back.",
      addtinalinfo: [
        {
          Color: "Pine Green, Stellar Black, Morning Mist",
          ProductType: "New, Renewed, Refurbished, Used",
          Storage: "128GB, 256GB",
          Brand: "OnePlus",
          Display: "6.7-inch QHD+ Fluid AMOLED",
          Capacity: "128GB, 256GB",
          Chip: "Snapdragon 888",
          CameraandVideo:
            "48MP main, 50MP ultra-wide, 8MP telephoto, 2MP monochrome",
          FrontCamera: "16MP with EIS",
          BatteryLife: "Up to 9 hours on Wi‑Fi",
          IntheBox:
            "OnePlus 9 Pro, Warp Charge 65T Adapter, USB Cable, Documentation",
          Height: "163.2 mm",
          Width: "73.6 mm",
          Weight: "197 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 30,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_4_1.jpg?v=1697644653",
      title: "Google Pixel 6 Pro 128GB Stormy Black",
      licontent: "30 sold in the last hour",
      lititle: "15 people are watching",
      liparaone: "50MP triple rear camera with advanced AI.",
      liparatwo: "5000mAh battery with fast and wireless charging.",
      liparathree: "120Hz Smooth Display with adaptive refresh rate.",
      reviewcount: 160,
      ratingcount: 4.8,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_18.jpg?v=1699289848",
      deliverytime: 5,
      sku: "GP-6P-128",
      vendor: "Google",
      category: "Featured Products, New Arrivals",
      tags: "Smart Phones & Tablets",
      price: 84999,
      availability: "In Stock",
      description:
        "Google Pixel 6 Pro comes with the latest Google Tensor processor and a stunning 120Hz OLED display.",
      addinfo: "Includes Google One membership for cloud storage.",
      shippingandreturn: "Free shipping and easy returns within 14 days.",
      reviews: "Exceptional camera performance and smooth user experience.",
      workwonderswithease:
        "Efficiently manages multitasking and high-performance applications.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_19.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_20.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_21.jpg?v=1699289847",
      productsupremequality: "Designed with a sleek glass and aluminum build.",
      addtinalinfo: [
        {
          Color: "Stormy Black, Cloudy White, Sorta Sunny",
          ProductType: "New, Renewed, Refurbished",
          Storage: "128GB, 256GB",
          Brand: "Google",
          Display: "6.7-inch OLED, 120Hz",
          Capacity: "128GB, 256GB",
          Chip: "Google Tensor",
          CameraandVideo: "50MP wide, 12MP ultra-wide, 48MP telephoto",
          FrontCamera: "11.1MP",
          BatteryLife: "Up to 24 hours",
          IntheBox: "Pixel 6 Pro, USB-C to USB-C cable, Quick Start Guide",
          Height: "163.9 mm",
          Width: "75.9 mm",
          Weight: "210 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 10,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_5_1.jpg?v=1697644653",
      title: "Sony Xperia 1 III 256GB Frosted Black",
      licontent: "10 sold in the last hour",
      lititle: "40 people are watching",
      liparaone: "12MP triple camera system with ZEISS optics.",
      liparatwo: "4500mAh battery with USB Power Delivery.",
      liparathree: "4K OLED display with 120Hz refresh rate.",
      reviewcount: 130,
      ratingcount: 4.5,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_22.jpg?v=1699289848",
      deliverytime: 6,
      sku: "SX1-III-256",
      vendor: "Sony",
      category: "Featured Products, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 94999,
      availability: "In Stock",
      description:
        "Sony Xperia 1 III offers a 4K HDR OLED display and professional-grade camera features for photo and video enthusiasts.",
      addinfo: "Includes Sony headphones and a protective case.",
      shippingandreturn: "Complimentary shipping and returns within 30 days.",
      reviews: "Superb display quality and camera performance.",
      workwonderswithease: "Ideal for media consumption and content creation.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_23.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_24.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_25.jpg?v=1699289847",
      productsupremequality:
        "Built with durable materials and high-quality display.",
      addtinalinfo: [
        {
          Color: "Frosted Black, Frosted Purple",
          ProductType: "New, Renewed",
          Storage: "256GB",
          Brand: "Sony",
          Display: "6.5-inch 4K HDR OLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo: "12MP triple rear cameras with 4K HDR recording",
          FrontCamera: "8MP",
          BatteryLife: "Up to 2 days",
          IntheBox: "Xperia 1 III, USB-C Cable, Headphones, Case",
          Height: "165.1 mm",
          Width: "71.2 mm",
          Weight: "186 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 20,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_6_1.jpg?v=1697644653",
      title: "Xiaomi Mi 11 Ultra 256GB Ceramic White",
      licontent: "20 sold in the last hour",
      lititle: "25 people are watching",
      liparaone: "50MP triple camera with 120x zoom.",
      liparatwo: "5000mAh battery with 67W fast charging.",
      liparathree: "6.81-inch AMOLED display with 120Hz refresh rate.",
      reviewcount: 190,
      ratingcount: 4.7,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_26.jpg?v=1699289848",
      deliverytime: 3,
      sku: "XM-M11U-256",
      vendor: "Xiaomi",
      category: "Best Selling, Featured Products",
      tags: "Smart Phones & Tablets",
      price: 79999,
      availability: "In Stock",
      description:
        "Xiaomi Mi 11 Ultra features a stunning AMOLED display, powerful camera system, and fast charging capabilities.",
      addinfo: "Includes a protective case and charging pad.",
      shippingandreturn: "Free shipping and easy returns within 15 days.",
      reviews: "Excellent camera performance and fast charging capabilities.",
      workwonderswithease: "Handles gaming and intensive tasks effortlessly.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_27.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_28.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_29.jpg?v=1699289847",
      productsupremequality:
        "Features high-quality ceramic back and durable build.",
      addtinalinfo: [
        {
          Color: "Ceramic White, Ceramic Black",
          ProductType: "New, Renewed",
          Storage: "256GB",
          Brand: "Xiaomi",
          Display: "6.81-inch AMOLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo: "50MP main, 48MP ultra-wide, 48MP telephoto",
          FrontCamera: "20MP",
          BatteryLife: "Up to 12 hours",
          IntheBox: "Mi 11 Ultra, Charging Pad, USB-C Cable, Case",
          Height: "164.3 mm",
          Width: "74.6 mm",
          Weight: "234 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 5,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_7_1.jpg?v=1697644653",
      title: "Oppo Find X3 Pro 256GB Gloss Black",
      licontent: "5 sold in the last hour",
      lititle: "35 people are watching",
      liparaone: "50MP quad camera with 5x hybrid zoom.",
      liparatwo: "4500mAh battery with 65W SuperVOOC 2.0.",
      liparathree: "6.7-inch AMOLED display with 120Hz refresh rate.",
      reviewcount: 140,
      ratingcount: 4.6,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_30.jpg?v=1699289848",
      deliverytime: 4,
      sku: "OP-FX3-256",
      vendor: "Oppo",
      category: "New Arrivals, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 84999,
      availability: "In Stock",
      description:
        "Oppo Find X3 Pro delivers an outstanding display and camera performance with advanced charging technology.",
      addinfo: "Includes a premium case and screen protector.",
      shippingandreturn: "Free shipping and 14-day return policy.",
      reviews: "Great camera setup and fast charging features.",
      workwonderswithease:
        "Efficiently handles high-performance tasks and gaming.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_31.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_32.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_33.jpg?v=1699289847",
      productsupremequality:
        "Elegant design with a sturdy build and high-quality materials.",
      addtinalinfo: [
        {
          Color: "Gloss Black, Gloss White",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Oppo",
          Display: "6.7-inch AMOLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo:
            "50MP main, 50MP ultra-wide, 13MP telephoto, 3MP microlens",
          FrontCamera: "32MP",
          BatteryLife: "Up to 8 hours",
          IntheBox: "Find X3 Pro, USB-C Cable, SuperVOOC Adapter, Case",
          Height: "163.6 mm",
          Width: "74.0 mm",
          Weight: "196 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 18,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_8_1.jpg?v=1697644653",
      title: "Huawei P40 Pro 256GB Silver Frost",
      licontent: "18 sold in the last hour",
      lititle: "28 people are watching",
      liparaone: "50MP Ultra Vision camera with RYYB sensor.",
      liparatwo: "4200mAh battery with 40W SuperCharge.",
      liparathree: "6.58-inch OLED display with 90Hz refresh rate.",
      reviewcount: 170,
      ratingcount: 4.7,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_34.jpg?v=1699289848",
      deliverytime: 5,
      sku: "HW-P40-256",
      vendor: "Huawei",
      category: "Featured Products, Best Selling",
      tags: "Smart Phones & Tablets",
      price: 79999,
      availability: "In Stock",
      description:
        "Huawei P40 Pro offers a stunning OLED display and powerful camera system with advanced AI features.",
      addinfo: "Includes a premium leather case and fast charger.",
      shippingandreturn: "Free shipping and 14-day return policy.",
      reviews: "Excellent camera performance with great batterylife.",
      workwonderswithease: "Ideal for photography and media consumption.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_35.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_36.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_37.jpg?v=1699289847",
      productsupremequality: "High-quality build with an elegant design.",
      addtinalinfo: [
        {
          Color: "Silver Frost, Black, Deep Sea Blue",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Huawei",
          Display: "6.58-inch OLED, 90Hz",
          Capacity: "256GB",
          Chip: "Kirin 990 5G",
          CameraandVideo: "50MP main, 40MP ultra-wide, 12MP telephoto",
          FrontCamera: "32MP",
          BatteryLife: "Up to 20 hours",
          IntheBox: "P40 Pro, USB-C Cable, SuperCharge Adapter, Case",
          Height: "158.2 mm",
          Width: "72.6 mm",
          Weight: "209 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 12,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_9_1.jpg?v=1697644653",
      title: "Realme GT 2 Pro 256GB Steel Blue",
      licontent: "12 sold in the last hour",
      lititle: "22 people are watching",
      liparaone: "50MP triple camera with ultrawide lens.",
      liparatwo: "5000mAh battery with 65W SuperDart charging.",
      liparathree: "6.7-inch AMOLED display with 120Hz refresh rate.",
      reviewcount: 200,
      ratingcount: 4.6,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_38.jpg?v=1699289848",
      deliverytime: 4,
      sku: "RM-GT2-256",
      vendor: "Realme",
      category: "Best Selling, Featured Products",
      tags: "Smart Phones & Tablets",
      price: 69999,
      availability: "In Stock",
      description:
        "Realme GT 2 Pro features a high-refresh-rate display and powerful camera setup at an affordable price.",
      addinfo: "Includes a protective case and fast charger.",
      shippingandreturn: "Free shipping and 14-day return policy.",
      reviews: "Excellent performance and great value for money.",
      workwonderswithease: "Handles heavy tasks and gaming with ease.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_39.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_40.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_41.jpg?v=1699289847",
      productsupremequality:
        "Features an innovative design and high-quality materials.",
      addtinalinfo: [
        {
          Color: "Steel Blue, Titanium Gray, Paper White",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Realme",
          Display: "6.7-inch AMOLED, 120Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 8 Gen 1",
          CameraandVideo: "50MP main, 50MP ultra-wide, 3MP macro",
          FrontCamera: "32MP",
          BatteryLife: "Up to 10 hours",
          IntheBox: "GT 2 Pro, USB-C Cable, SuperDart Charger, Case",
          Height: "163.2 mm",
          Width: "75.8 mm",
          Weight: "189 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 22,
      imgurl:
        "https://demo-morata.myshopify.com/cdn/shop/products/products_10_1.jpg?v=1697644653",
      title: "Asus ROG Phone 5 256GB Storm White",
      licontent: "22 sold in the last hour",
      lititle: "32 people are watching",
      liparaone: "64MP triple camera with customizable AirTriggers.",
      liparatwo: "6000mAh battery with 65W HyperCharge.",
      liparathree: "6.78-inch AMOLED display with 144Hz refresh rate.",
      reviewcount: 220,
      ratingcount: 4.9,
      broadimg:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_42.jpg?v=1699289848",
      deliverytime: 7,
      sku: "AS-ROG5-256",
      vendor: "Asus",
      category: "Featured Products, New Arrivals",
      tags: "Smart Phones & Tablets",
      price: 99999,
      availability: "In Stock",
      description:
        "Asus ROG Phone 5 offers an unparalleled gaming experience with its high-refresh-rate display and massive battery.",
      addinfo: "Includes a gaming case and AeroActive Cooler.",
      shippingandreturn: "Free shipping and easy returns within 15 days.",
      reviews:
        "The ultimate gaming phone with top-notch performance and features.",
      workwonderswithease:
        "Handles intensive gaming and multitasking with ease.",
      imgone:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_43.jpg?v=1699289845",
      imgtwo:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_44.jpg?v=1699289846",
      imgthree:
        "https://cdn.shopify.com/s/files/1/0836/9845/0750/files/img_content_45.jpg?v=1699289847",
      productsupremequality:
        "Engineered for gamers with a robust build and advanced cooling.",
      addtinalinfo: [
        {
          Color: "Storm White, Phantom Black",
          ProductType: "New",
          Storage: "256GB",
          Brand: "Asus",
          Display: "6.78-inch AMOLED, 144Hz",
          Capacity: "256GB",
          Chip: "Snapdragon 888",
          CameraandVideo: "64MP main, 13MP ultra-wide, 5MP macro",
          FrontCamera: "24MP",
          BatteryLife: "Up to 12 hours",
          IntheBox: "ROG Phone 5, AeroActive Cooler, USB-C Cable, Case",
          Height: "172.8 mm",
          Width: "77.3 mm",
          Weight: "238 grams",
          MobileNetwork: "5G",
        },
      ],
      shipping: [
        {
          lione: "Complimentary ground shipping within 1 to 7 business days",
          litwo: "In- store collection available within 1 to 7 business days",
          litthree: "Next - day and Express delivery options also available",
          lifour:
            "Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items",
          lifive:
            "See the delivery FAQs for details on shipping methods, costs and delivery time",
        },
      ],
      returnexchange: [
        {
          lione: "Easy and complimentary, within 14 days",
          litwo: "See conditions and procedure in our return FAQs",
        },
      ],
    },
    {
      discounttag: 15,
      imgurl: "https://example.com/images/laptop1.jpg",
      title: "Dell XPS 15 9510 16GB RAM 512GB SSD",
      licontent: "30 sold in the last hour",
      lititle: "40 people are watching",
      liparaone: "15.6-inch 4K UHD Display",
      liparatwo: "Intel Core i7-11800H, NVIDIA GeForce RTX 3050",
      liparathree: "16GB RAM, 512GB SSD",
      reviewcount: 320,
      ratingcount: 4.7,
      broadimg: "https://example.com/images/dell-xps-15.jpg",
      deliverytime: 5,
      sku: "DL-XPS-15-512",
      vendor: "Dell",
      category: "Laptops, Featured Products",
      tags: "High Performance, Gaming Laptops",
      price: 149999,
      availability: "In Stock",
      description:
        "The Dell XPS 15 combines power and portability with a stunning 4K UHD display, fast processing, and ample storage, ideal for professionals and gamers alike.",
      addinfo: "Includes a 1-year warranty and accidental damage protection.",
      shippingandreturn:
        "Free shipping within 3 to 7 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent build quality and performance. Ideal for both work and gaming.",
      workwonderswithease:
        "Handles demanding tasks effortlessly, from video editing to gaming, with its powerful CPU and GPU.",
      imgone: "https://example.com/images/laptop1-side.jpg",
      imgtwo: "https://example.com/images/laptop1-back.jpg",
      imgthree: "https://example.com/images/laptop1-open.jpg",
      additionalinfo: {
        Color: "Space Black, Silver, Red",
        ProductType: "New, Renewed, Refurbished, Used",
        Storage: "64GB, 512GB, 2TB",
        Brand: "Dell",
        Display: "15.6-inch 4K UHD",
        Capacity: "512GB SSD",
        Chip: "Intel Core i7-11800H",
        CameraandVideo: "720p HD Webcam",
        FrontCamera: "720p HD",
        BatteryLife: "Up to 8 hours",
        IntheBox: "Laptop, Charger, Manual",
        Height: "0.73 inches",
        Width: "13.57 inches",
        Weight: "4.3 pounds",
        MobileNetwork: "Wi-Fi 6",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 7 business days",
        litwo: "In-store collection available within 3 to 7 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 25,
      imgurl: "https://example.com/images/smartwatch1.jpg",
      title: "Apple Watch Series 7 GPS 45mm",
      licontent: "15 sold in the last hour",
      lititle: "50 people are watching",
      liparaone: "Always-On Retina display",
      liparatwo: "Blood Oxygen and ECG Apps",
      liparathree: "45mm Case, GPS Model",
      reviewcount: 290,
      ratingcount: 4.6,
      broadimg: "https://example.com/images/apple-watch-series7.jpg",
      deliverytime: 2,
      sku: "AW-S7-45MM",
      vendor: "Apple",
      category: "Wearables, Featured Products",
      tags: "Smartwatch, Fitness",
      price: 39999,
      availability: "In Stock",
      description:
        "The Apple Watch Series 7 features a larger display and advanced health features like blood oxygen monitoring and ECG. It's perfect for staying connected and healthy.",
      addinfo: "Includes 1-year warranty and AppleCare+ optional.",
      shippingandreturn:
        "Free shipping within 2 to 4 business days. Return within 30 days for a full refund.",
      reviews:
        "The larger display is amazing, and the health features are very useful.",
      workwonderswithease:
        "Tracks your fitness and health metrics accurately, with a long-lasting battery.",
      imgone: "https://example.com/images/smartwatch1-side.jpg",
      imgtwo: "https://example.com/images/smartwatch1-back.jpg",
      imgthree: "https://example.com/images/smartwatch1-front.jpg",
      additionalinfo: {
        Color: "Midnight, Starlight, Green",
        ProductType: "New, Refurbished, Used",
        Band: "Sport Band, Solo Loop, Braided Solo Loop",
        Display: "Always-On Retina",
        Chip: "S7 with 64-bit dual-core processor",
        CameraandVideo: "No Camera",
        BatteryLife: "Up to 18 hours",
        IntheBox: "Apple Watch Series 7, Magnetic Charger to USB-C Cable",
        Height: "1.77 inches (45 mm)",
        Width: "1.53 inches (39 mm)",
        Weight: "1.4 ounces (39.9 grams)",
        MobileNetwork: "GPS",
      },
      shipping: {
        lione: "Complimentary ground shipping within 2 to 4 business days",
        litwo: "In-store collection available within 2 to 4 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 30,
      imgurl: "https://example.com/images/earbuds1.jpg",
      title: "Sony WF-1000XM4 Wireless Earbuds",
      licontent: "40 sold in the last hour",
      lititle: "60 people are watching",
      liparaone: "Industry-Leading Noise Canceling",
      liparatwo: "Up to 24 Hours of Battery Life with Case",
      liparathree: "IPX4 Water Resistance",
      reviewcount: 670,
      ratingcount: 4.9,
      broadimg: "https://example.com/images/sony-wf-1000xm4.jpg",
      deliverytime: 3,
      sku: "SONY-WF1000XM4",
      vendor: "Sony",
      category: "Audio, Featured Products",
      tags: "Wireless, Noise-Canceling",
      price: 19999,
      availability: "In Stock",
      description:
        "The Sony WF-1000XM4 earbuds offer exceptional sound quality with advanced noise-canceling technology, perfect for music lovers and frequent travelers.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Amazing sound quality and noise cancelation. They fit perfectly and are very comfortable.",
      workwonderswithease:
        "Provides an immersive audio experience with rich bass and clear treble, blocking out unwanted noise.",
      imgone: "https://example.com/images/earbuds1-side.jpg",
      imgtwo: "https://example.com/images/earbuds1-back.jpg",
      imgthree: "https://example.com/images/earbuds1-front.jpg",
      additionalinfo: {
        Color: "Black, Silver",
        ProductType: "New, Refurbished, Used",
        BatteryLife: "Up to 24 hours with charging case",
        Brand: "Sony",
        Connectivity: "Bluetooth 5.2",
        NoiseCancelation: "Advanced Noise Cancelation",
        Charging: "Wireless Charging",
        IntheBox: "Earbuds, Charging Case, USB-C Charging Cable, Ear Tips",
        Weight: "7.3 grams per earbud",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 18,
      imgurl: "https://example.com/images/laptop2.jpg",
      title: "HP Spectre x360 14 2-in-1 Laptop",
      licontent: "20 sold in the last hour",
      lititle: "25 people are watching",
      liparaone: "13.5-inch OLED Display",
      liparatwo: "Intel Core i7, 16GB RAM, 1TB SSD",
      liparathree: "Convertible Design",
      reviewcount: 400,
      ratingcount: 4.8,
      broadimg: "https://example.com/images/hp-spectre-x360.jpg",
      deliverytime: 4,
      sku: "HP-SPECTRE-X360",
      vendor: "HP",
      category: "Laptops, Featured Products",
      tags: "Convertible, High Performance",
      price: 129999,
      availability: "In Stock",
      description:
        "The HP Spectre x360 offers a versatile 2-in-1 design with a vibrant OLED display and powerful internals, perfect for productivity and entertainment.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 4 to 6 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent display and performance. The 2-in-1 design is very useful.",
      workwonderswithease:
        "Transforms between laptop and tablet modes with ease, featuring a stunning OLED display.",
      imgone: "https://example.com/images/laptop2-side.jpg",
      imgtwo: "https://example.com/images/laptop2-back.jpg",
      imgthree: "https://example.com/images/laptop2-open.jpg",
      additionalinfo: {
        Color: "Nightfall Black, Natural Silver",
        ProductType: "New, Renewed, Refurbished",
        Storage: "1TB SSD",
        Brand: "HP",
        Display: "13.5-inch OLED",
        Capacity: "16GB RAM",
        Chip: "Intel Core i7",
        CameraandVideo: "720p HD Webcam",
        FrontCamera: "Yes",
        BatteryLife: "Up to 10 hours",
        IntheBox: "Laptop, Charger, Pen",
        Height: "0.67 inches",
        Width: "12.02 inches",
        Weight: "3.0 pounds",
        MobileNetwork: "Wi-Fi 6",
      },
      shipping: {
        lione: "Complimentary ground shipping within 4 to 6 business days",
        litwo: "In-store collection available within 4 to 6 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 20,
      imgurl: "https://example.com/images/tablet1.jpg",
      title: "Samsung Galaxy Tab S8 Ultra",
      licontent: "10 sold in the last hour",
      lititle: "35 people are watching",
      liparaone: "14.6-inch Super AMOLED Display",
      liparatwo: "Qualcomm Snapdragon 8 Gen 1, 12GB RAM",
      liparathree: "256GB Storage",
      reviewcount: 250,
      ratingcount: 4.9,
      broadimg: "https://example.com/images/samsung-galaxy-tab-s8.jpg",
      deliverytime: 5,
      sku: "SAMSUNG-TAB-S8-ULTRA",
      vendor: "Samsung",
      category: "Tablets, Featured Products",
      tags: "High Performance, Productivity",
      price: 84999,
      availability: "In Stock",
      description:
        "The Samsung Galaxy Tab S8 Ultra is a high-end tablet featuring a large Super AMOLED display and powerful internals, ideal for productivity and multimedia.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 5 to 7 business days. Return within 30 days for a full refund.",
      reviews:
        "The Super AMOLED display is fantastic, and the performance is top-notch.",
      workwonderswithease:
        "Handles all tasks with ease, from video streaming to productivity apps, with its powerful processor and large display.",
      imgone: "https://example.com/images/tablet1-side.jpg",
      imgtwo: "https://example.com/images/tablet1-back.jpg",
      imgthree: "https://example.com/images/tablet1-front.jpg",
      additionalinfo: {
        Color: "Graphite, Silver",
        ProductType: "New, Refurbished, Used",
        Storage: "256GB",
        Brand: "Samsung",
        Display: "14.6-inch Super AMOLED",
        Capacity: "12GB RAM",
        Chip: "Qualcomm Snapdragon 8 Gen 1",
        CameraandVideo: "13MP Rear, 6MP Front",
        FrontCamera: "6MP Ultra Wide",
        BatteryLife: "Up to 14 hours",
        IntheBox: "Tablet, S Pen, Charger, USB-C Cable",
        Height: "12.2 inches",
        Width: "8.2 inches",
        Weight: "1.6 pounds",
        MobileNetwork: "Wi-Fi 6",
      },
      shipping: {
        lione: "Complimentary ground shipping within 5 to 7 business days",
        litwo: "In-store collection available within 5 to 7 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 22,
      imgurl: "https://example.com/images/phone1.jpg",
      title: "Google Pixel 7 Pro",
      licontent: "50 sold in the last hour",
      lititle: "75 people are watching",
      liparaone: "6.7-inch OLED Display",
      liparatwo: "Google Tensor Processor, 12GB RAM",
      liparathree: "128GB Storage",
      reviewcount: 540,
      ratingcount: 4.8,
      broadimg: "https://example.com/images/google-pixel-7-pro.jpg",
      deliverytime: 3,
      sku: "GOOGLE-PIXEL-7-PRO",
      vendor: "Google",
      category: "Phones, Featured Products",
      tags: "Smartphone, High Performance",
      price: 89999,
      availability: "In Stock",
      description:
        "The Google Pixel 7 Pro offers a stunning OLED display and powerful Tensor processor, ideal for photography and performance.",
      addinfo: "Includes a 1-year warranty and optional extended warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent camera quality and smooth performance. The OLED display is brilliant.",
      workwonderswithease:
        "Delivers exceptional performance and camera capabilities with its advanced Tensor processor.",
      imgone: "https://example.com/images/phone1-side.jpg",
      imgtwo: "https://example.com/images/phone1-back.jpg",
      imgthree: "https://example.com/images/phone1-front.jpg",
      additionalinfo: {
        Color: "Obsidian, Snow, Hazel",
        ProductType: "New, Refurbished, Used",
        Storage: "128GB",
        Brand: "Google",
        Display: "6.7-inch OLED",
        Capacity: "12GB RAM",
        Chip: "Google Tensor",
        CameraandVideo: "50MP Rear, 11MP Front",
        FrontCamera: "11MP Ultra Wide",
        BatteryLife: "Up to 24 hours",
        IntheBox: "Phone, Charger, USB-C Cable, Quick Start Guide",
        Height: "6.8 inches",
        Width: "3.0 inches",
        Weight: "7.2 ounces",
        MobileNetwork: "5G",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 10,
      imgurl: "https://example.com/images/monitor1.jpg",
      title: "LG UltraWide 34-inch Monitor",
      licontent: "25 sold in the last hour",
      lititle: "40 people are watching",
      liparaone: "34-inch Curved UltraWide Display",
      liparatwo: "3440 x 1440 Resolution, 60Hz",
      liparathree: "HDR10 Support",
      reviewcount: 180,
      ratingcount: 4.6,
      broadimg: "https://example.com/images/lg-ultrawide.jpg",
      deliverytime: 4,
      sku: "LG-ULTRAWIDE-34",
      vendor: "LG",
      category: "Monitors, Featured Products",
      tags: "UltraWide, High Resolution",
      price: 59999,
      availability: "In Stock",
      description:
        "The LG UltraWide monitor offers a vast curved display with high resolution, perfect for multitasking and immersive gaming.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 4 to 6 business days. Return within 30 days for a full refund.",
      reviews:
        "Fantastic screen for gaming and productivity. The curve makes it very immersive.",
      workwonderswithease:
        "Enhances your productivity and gaming experience with its wide and curved display.",
      imgone: "https://example.com/images/monitor1-side.jpg",
      imgtwo: "https://example.com/images/monitor1-back.jpg",
      imgthree: "https://example.com/images/monitor1-front.jpg",
      additionalinfo: {
        Color: "Black",
        ProductType: "New",
        Display: "34-inch Curved UltraWide",
        Resolution: "3440 x 1440",
        RefreshRate: "60Hz",
        HDR: "HDR10",
        Ports: "HDMI, DisplayPort, USB-C",
        IntheBox: "Monitor, Stand, Power Cable, HDMI Cable",
        Height: "15.5 inches",
        Width: "32.5 inches",
        Weight: "16.5 pounds",
        MobileNetwork: "None",
      },
      shipping: {
        lione: "Complimentary ground shipping within 4 to 6 business days",
        litwo: "In-store collection available within 4 to 6 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 12,
      imgurl: "https://example.com/images/keyboard1.jpg",
      title: "Logitech MX Mechanical Keyboard",
      licontent: "12 sold in the last hour",
      lititle: "15 people are watching",
      liparaone: "Mechanical Switches",
      liparatwo: "Backlit Keys, USB-C Charging",
      liparathree: "Multi-Device Connectivity",
      reviewcount: 110,
      ratingcount: 4.5,
      broadimg: "https://example.com/images/logitech-mx-mechanical.jpg",
      deliverytime: 3,
      sku: "LOGITECH-MX-MECH",
      vendor: "Logitech",
      category: "Keyboards, Featured Products",
      tags: "Mechanical, Backlit",
      price: 11999,
      availability: "In Stock",
      description:
        "The Logitech MX Mechanical Keyboard offers a premium typing experience with mechanical switches and customizable backlighting.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Great typing experience with solid build quality. The backlighting is a nice touch.",
      workwonderswithease:
        "Offers a satisfying typing experience with tactile feedback and customizable lighting.",
      imgone: "https://example.com/images/keyboard1-side.jpg",
      imgtwo: "https://example.com/images/keyboard1-back.jpg",
      imgthree: "https://example.com/images/keyboard1-front.jpg",
      additionalinfo: {
        Color: "Gray",
        ProductType: "New",
        SwitchType: "Mechanical",
        Connectivity: "Bluetooth, USB-C",
        Backlighting: "Yes",
        IntheBox: "Keyboard, USB-C Cable, Documentation",
        Height: "0.9 inches",
        Width: "17.6 inches",
        Weight: "1.6 pounds",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 35,
      imgurl: "https://example.com/images/monitor2.jpg",
      title: "Acer Predator X34 Curved Monitor",
      licontent: "45 sold in the last hour",
      lititle: "60 people are watching",
      liparaone: "34-inch WQHD Curved Display",
      liparatwo: "144Hz Refresh Rate, G-SYNC Compatible",
      liparathree: "HDR10 Support",
      reviewcount: 310,
      ratingcount: 4.7,
      broadimg: "https://example.com/images/acer-predator-x34.jpg",
      deliverytime: 5,
      sku: "ACER-PREDATOR-X34",
      vendor: "Acer",
      category: "Monitors, Featured Products",
      tags: "Gaming, High Performance",
      price: 74999,
      availability: "In Stock",
      description:
        "The Acer Predator X34 offers a high refresh rate and G-SYNC compatibility, providing a smooth and immersive gaming experience.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 5 to 7 business days. Return within 30 days for a full refund.",
      reviews:
        "Amazing gaming monitor with excellent refresh rate and G-SYNC support.",
      workwonderswithease:
        "Enhances gaming experience with its high refresh rate and curved display.",
      imgone: "https://example.com/images/monitor2-side.jpg",
      imgtwo: "https://example.com/images/monitor2-back.jpg",
      imgthree: "https://example.com/images/monitor2-front.jpg",
      additionalinfo: {
        Color: "Black",
        ProductType: "New",
        Display: "34-inch WQHD Curved",
        Resolution: "3440 x 1440",
        RefreshRate: "144Hz",
        HDR: "HDR10",
        Ports: "HDMI, DisplayPort",
        IntheBox: "Monitor, Stand, Power Cable, HDMI Cable",
        Height: "15.5 inches",
        Width: "32.5 inches",
        Weight: "18.3 pounds",
        MobileNetwork: "None",
      },
      shipping: {
        lione: "Complimentary ground shipping within 5 to 7 business days",
        litwo: "In-store collection available within 5 to 7 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
    {
      discounttag: 8,
      imgurl: "https://example.com/images/speaker1.jpg",
      title: "Bose SoundLink Revolve+ Bluetooth Speaker",
      licontent: "20 sold in the last hour",
      lititle: "30 people are watching",
      liparaone: "360-Degree Sound",
      liparatwo: "Up to 16 Hours of Battery Life",
      liparathree: "Water Resistant",
      reviewcount: 220,
      ratingcount: 4.6,
      broadimg: "https://example.com/images/bose-soundlink-revolve.jpg",
      deliverytime: 3,
      sku: "BOSE-SOUNDLINK-REVOLVE",
      vendor: "Bose",
      category: "Audio, Featured Products",
      tags: "Portable, High Quality",
      price: 19999,
      availability: "In Stock",
      description:
        "The Bose SoundLink Revolve+ delivers 360-degree sound with long battery life, ideal for enjoying music at home or on the go.",
      addinfo: "Includes a 1-year warranty.",
      shippingandreturn:
        "Free shipping within 3 to 5 business days. Return within 30 days for a full refund.",
      reviews:
        "Excellent sound quality and build. The 360-degree feature is great for parties.",
      workwonderswithease:
        "Provides rich and immersive sound experience with its unique 360-degree design.",
      imgone: "https://example.com/images/speaker1-side.jpg",
      imgtwo: "https://example.com/images/speaker1-back.jpg",
      imgthree: "https://example.com/images/speaker1-front.jpg",
      additionalinfo: {
        Color: "Triple Black, Lux Gray",
        ProductType: "New",
        Connectivity: "Bluetooth",
        BatteryLife: "Up to 16 hours",
        WaterResistance: "IPX4",
        IntheBox: "Speaker, USB Charging Cable, AC Power Adapter",
        Height: "7.5 inches",
        Width: "4.1 inches",
        Weight: "2.0 pounds",
      },
      shipping: {
        lione: "Complimentary ground shipping within 3 to 5 business days",
        litwo: "In-store collection available within 3 to 5 business days",
        litthree: "Next-day and Express delivery options also available",
        lifour: "Purchases are delivered in a secure box",
        lifive:
          "See the delivery FAQs for details on shipping methods, costs and delivery time",
      },
      returnexchange: {
        lione: "Easy and complimentary, within 30 days",
        litwo: "See conditions and procedure in our return FAQs",
      },
    },
  ];
  for (let e of fullproducts) {
    let allitems = new allproducts(e);
    await allitems.save();
  }
};
sendatatodatabase();
app.use("/auth", require("./Server/Auth/api.js"));
app.use("/auth", require("./Server/Auth/auth.js"));
