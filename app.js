/* ==========================================================================
   PRIME TRADERS WHOLESALE WEBSITE LOGIC (app.js)
   ========================================================================== */

// PRODUCT DATABASE (Wholesale Focused)
const PRODUCTS = [
  {
    id: 1,
    code: 'HH001',
    name: 'Bubble Soap Case',
    brand: 'Prime',
    category: 'Bath',
    hsn: '3924',
    mrp: 63,
    unitPrice: 21.06,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_1.jpg',
    description: 'Charming bubble-shaped soap case, perfect for home bathrooms.'
  },
  {
    id: 2,
    code: 'HH002',
    name: 'Bliss Soap Case',
    brand: 'Bliss',
    category: 'Bath',
    hsn: '3924',
    mrp: 69,
    unitPrice: 23.22,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_2.jpg',
    description: 'Elegantly designed soap case offering a dry and clean soap storage.'
  },
  {
    id: 3,
    code: 'HH003',
    name: 'Scarlet Soap Case',
    brand: 'Scarlet',
    category: 'Bath',
    hsn: '3924',
    mrp: 77,
    unitPrice: 24.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_3.jpg',
    description: 'Durable premium-grade soap case with a protective leakproof cover.'
  },
  {
    id: 4,
    code: 'HH004',
    name: 'Dive Soap Case',
    brand: 'Dive',
    category: 'Bath',
    hsn: '3924',
    mrp: 63,
    unitPrice: 21.06,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_4.jpg',
    description: 'Compact rectangular soap case ideal for travel and outdoor trips.'
  },
  {
    id: 5,
    code: 'HH005',
    name: 'Pacefi Soap Case',
    brand: 'Pacefi',
    category: 'Bath',
    hsn: '3924',
    mrp: 72,
    unitPrice: 24.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_5.jpg',
    description: 'Ventilated design soap case with standalone feet to prevent moisture.'
  },
  {
    id: 6,
    code: 'HH006',
    name: 'Twin Soap Case',
    brand: 'Prime',
    category: 'Bath',
    hsn: '3924',
    mrp: 90,
    unitPrice: 26.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_6.jpg',
    description: 'Double-compartment soap case for storing two bars of soap simultaneously.'
  },
  {
    id: 7,
    code: 'HH007',
    name: 'Eric Soap Case',
    brand: 'Eric',
    category: 'Bath',
    hsn: '3924',
    mrp: 59,
    unitPrice: 20.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_7.jpg',
    description: 'Simple and functional soap container made from food-grade plastic.'
  },
  {
    id: 8,
    code: 'HH008',
    name: 'Duton Soap Case',
    brand: 'Duton',
    category: 'Bath',
    hsn: '3924',
    mrp: 89,
    unitPrice: 30.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_8.jpg',
    description: 'Premium sturdy soap dish with textured non-slip bottom.'
  },
  {
    id: 9,
    code: 'HH009',
    name: 'Barrel Dispenser',
    brand: 'Prime',
    category: 'Bath',
    hsn: '3924',
    mrp: 83,
    unitPrice: 28.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_9.jpg',
    description: 'Elegant barrel-style liquid soap dispenser for kitchen or bathroom counter.'
  },
  {
    id: 10,
    code: 'HH010',
    name: 'Soap Dispenser',
    brand: 'Prime',
    category: 'Bath',
    hsn: '3924',
    mrp: 83,
    unitPrice: 28.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/soap_case_10.jpg',
    description: 'Standard wall or counter soap dispenser with an easy pump handle.'
  },
  {
    id: 11,
    code: 'HH011',
    name: 'Slide Salt & Pepper Shaker Set',
    brand: 'Slide',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 408,
    unitPrice: 139.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/salt_pepper_2.jpg',
    description: 'Modern slide-mechanism salt and pepper shaker container for dining.'
  },
  {
    id: 12,
    code: 'HH012',
    name: 'Organo Salt & Pepper Shaker Set',
    brand: 'Organo',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 615,
    unitPrice: 218.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/salt_pepper_1.jpg',
    description: 'Premium aesthetic glass and steel salt/pepper dispenser set.'
  },
  {
    id: 13,
    code: 'HH013',
    name: 'Instyle 001 Spice Jar Set (6 Pcs)',
    brand: 'Instyle',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 384,
    unitPrice: 117.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Set of 6 modern spice storage jars with matching rack tray.'
  },
  {
    id: 14,
    code: 'HH014',
    name: 'Instyle 002 Utility Cup Set (6 Pcs)',
    brand: 'Instyle',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 384,
    unitPrice: 117.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Set of 6 highly durable retail packaging cups.'
  },
  {
    id: 15,
    code: 'HH015',
    name: 'Instyle 003 Bowl Set (6 Pcs)',
    brand: 'Instyle',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 384,
    unitPrice: 117.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Set of 6 matching soup/cereal bowls, break-resistant structure.'
  },
  {
    id: 16,
    code: 'HH016',
    name: 'Euro Clean Dust Pan Model 1',
    brand: 'Euro Clean',
    category: 'Cleaning',
    hsn: '9603',
    mrp: 0,
    unitPrice: 394.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustpan_1.jpg',
    description: 'Heavy-duty dustpan with a flexible rubber lip to gather fine dust.'
  },
  {
    id: 17,
    code: 'HH017',
    name: 'Euro Clean Dust Pan Model 2',
    brand: 'Euro Clean',
    category: 'Cleaning',
    hsn: '9603',
    mrp: 307,
    unitPrice: 327.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustpan_1.jpg',
    description: 'Standard dustpan with ergonomic handle for quick sweeping.'
  },
  {
    id: 18,
    code: 'HH018',
    name: 'Givsay Neo Stand',
    brand: 'Givsay',
    category: 'Organization',
    hsn: '3924',
    mrp: 334,
    unitPrice: 112.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/container_1.jpg',
    description: 'Modern modular tray stand for kitchen countertops or cupboards.'
  },
  {
    id: 19,
    code: 'HH019',
    name: 'Crispy-Nxt Insulated Lunch Box',
    brand: 'Crispy',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 317,
    unitPrice: 110.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/lunchbox_1.jpg',
    description: 'Leakproof insulated lunch box with multiple compartments.'
  },
  {
    id: 20,
    code: 'HH020',
    name: 'Crispy Standard Lunch Box',
    brand: 'Crispy',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 310,
    unitPrice: 105.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/lunchbox_2.jpg',
    description: 'Classic lunch box container with strong side locking clips.'
  },
  {
    id: 21,
    code: 'HH021',
    name: '4-in-1 Multi-Purpose Container (S)',
    brand: 'Prime',
    category: 'Organization',
    hsn: '3924',
    mrp: 0,
    unitPrice: 110.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/container_2.jpg',
    description: 'Set of 4 stackable mini containers for storing grains and spices.'
  },
  {
    id: 22,
    code: 'HH022',
    name: '4-in-1 Multi-Purpose Container (M)',
    brand: 'Prime',
    category: 'Organization',
    hsn: '3924',
    mrp: 0,
    unitPrice: 149.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/container_2.jpg',
    description: 'Set of 4 stackable medium containers with airtight color-coded lids.'
  },
  {
    id: 23,
    code: 'HH023',
    name: '4-in-1 Multi-Purpose Container (L)',
    brand: 'Prime',
    category: 'Organization',
    hsn: '3924',
    mrp: 0,
    unitPrice: 249.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/container_3.jpg',
    description: 'Set of 4 large-capacity storage containers for pantry goods.'
  },
  {
    id: 24,
    code: 'HH024',
    name: 'Signet Multipurpose Stand',
    brand: 'Signet',
    category: 'Organization',
    hsn: '3924',
    mrp: 208,
    unitPrice: 70.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_2.jpg',
    description: 'Durable plastic stand with multiple tiers for kitchen organization.'
  },
  {
    id: 25,
    code: 'HH025',
    name: 'Accura Multipurpose Stand',
    brand: 'Accura',
    category: 'Organization',
    hsn: '3924',
    mrp: 307,
    unitPrice: 104.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_1.jpg',
    description: 'Heavy-duty corner storage rack for condiments, bathroom accessories, or office files.'
  },
  {
    id: 26,
    code: 'HH026',
    name: 'Omax Multi-Purpose Stand',
    brand: 'Omax',
    category: 'Organization',
    hsn: '3924',
    mrp: 89,
    unitPrice: 30.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_3.jpg',
    description: 'Compact desk/tabletop organizers for cosmetics, stationery, and small items.'
  },
  {
    id: 27,
    code: 'HH027',
    name: 'Venus Multi-Purpose Stand',
    brand: 'Venus',
    category: 'Organization',
    hsn: '3924',
    mrp: 108,
    unitPrice: 36.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_4.jpg',
    description: 'Versatile freestanding wire-style plastic organizer shelves.'
  },
  {
    id: 28,
    code: 'HH028',
    name: 'Ayion Multi-Purpose Stand',
    brand: 'Ayion',
    category: 'Organization',
    hsn: '3924',
    mrp: 66,
    unitPrice: 22.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_5.jpg',
    description: 'Simple lightweight single-tier organizer shelf stand.'
  },
  {
    id: 29,
    code: 'HH029',
    name: 'Murtbl Multi-Poose Stand',
    brand: 'Murtbl',
    category: 'Organization',
    hsn: '3924',
    mrp: 97,
    unitPrice: 32.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_6.jpg',
    description: 'Durable design organizer stand for dishes or toilet accessories.'
  },
  {
    id: 30,
    code: 'HH030',
    name: 'Ruby Multi-Purpose Stand',
    brand: 'Ruby',
    category: 'Organization',
    hsn: '3924',
    mrp: 56,
    unitPrice: 19.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/stand_7.jpg',
    description: 'Small economy size multi-purpose plastic shelf stand.'
  },
  {
    id: 31,
    code: 'HH031',
    name: 'One Tea Spoon Set (Small)',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '8215',
    mrp: 0,
    unitPrice: 172.00,
    caseQty: 9,
    moqCases: 1,
    image: 'assets/spoon_1.jpg',
    description: 'Stainless steel small teaspoons set, perfect for everyday tea/coffee.'
  },
  {
    id: 32,
    code: 'HH032',
    name: 'Half Table Spoon Set (Medium)',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '8215',
    mrp: 0,
    unitPrice: 326.00,
    caseQty: 5,
    moqCases: 1,
    image: 'assets/spoon_2.jpg',
    description: 'Classic stainless steel medium tablespoon set. Durable polish.'
  },
  {
    id: 33,
    code: 'HH033',
    name: 'One Table Spoon Set (Medium)',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '8215',
    mrp: 0,
    unitPrice: 411.00,
    caseQty: 4,
    moqCases: 1,
    image: 'assets/spoon_3.jpg',
    description: 'Premium heavier-gauge tablespoon set. High mirror-finish polishing.'
  },
  {
    id: 34,
    code: 'HH034',
    name: 'Neo PP Water Jug 3L',
    brand: 'Neo',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 236,
    unitPrice: 78.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/jug_1.jpg',
    description: 'Large 3-litre capacity plastic water jug. Food-grade material with secure lid.'
  },
  {
    id: 35,
    code: 'HH035',
    name: 'Neo PP Printed Water Jug',
    brand: 'Neo',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 279,
    unitPrice: 97.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/jug_2.jpg',
    description: 'Premium printed design plastic water jug with pouring spout.'
  },
  {
    id: 36,
    code: 'HH036',
    name: 'Neo Clear Water Jug',
    brand: 'Neo',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 245,
    unitPrice: 81.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/jug_3.jpg',
    description: 'Clear transparent plastic water jug. Allows level monitoring.'
  },
  {
    id: 37,
    code: 'HH037',
    name: 'Omega Small Dustbin (5.6L)',
    brand: 'Omega',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 306,
    unitPrice: 93.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustbin_3.jpg',
    description: 'Compact plastic dustbin for office desks, rooms, or bathrooms.'
  },
  {
    id: 38,
    code: 'HH038',
    name: 'Omega Medium Dustbin',
    brand: 'Omega',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 356,
    unitPrice: 107.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustbin_4.jpg',
    description: 'Mid-size plastic dustbin, versatile for kitchen or indoor usage.'
  },
  {
    id: 39,
    code: 'HH039',
    name: 'Omega Big Dustbin (10.5L)',
    brand: 'Omega',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 381,
    unitPrice: 112.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustbin_5.jpg',
    description: 'Large open-top plastic dustbin, ideal for shops, offices, or common rooms.'
  },
  {
    id: 40,
    code: 'HH040',
    name: 'Omega Swing-Lid Dustbin (5.6L)',
    brand: 'Omega',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 439,
    unitPrice: 143.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustbin_2.jpg',
    description: 'Small swing-top lid dustbin to keep waste hidden and odor-free.'
  },
  {
    id: 41,
    code: 'HH041',
    name: 'Omega Swing-Lid Dustbin (10.6L)',
    brand: 'Omega',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 455,
    unitPrice: 139.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustbin_2.jpg',
    description: 'Large swing-top lid dustbin for kitchen, warehouse, or commercial rooms.'
  },
  {
    id: 42,
    code: 'HH042',
    name: 'Easy Pedal Dustbin (Small)',
    brand: 'Easy',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 115,
    unitPrice: 39.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/pedalbin_1.jpg',
    description: 'Hands-free pedal operated small plastic dustbin. Practical design.'
  },
  {
    id: 43,
    code: 'HH043',
    name: 'Easy Pedal Dustbin (Medium)',
    brand: 'Easy',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 176,
    unitPrice: 59.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/pedalbin_1.jpg',
    description: 'Mid-size hands-free pedal operated trash can. Sturdy mechanism.'
  },
  {
    id: 44,
    code: 'HH044',
    name: 'Easy Pedal Dustbin (Large)',
    brand: 'Easy',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 259,
    unitPrice: 139.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/pedalbin_1.jpg',
    description: 'Large hands-free pedal operated plastic dustbin for bulk waste.'
  },
  {
    id: 45,
    code: 'HH045',
    name: 'Plastic Hanger (Heart Design)',
    brand: 'Plastic Craft',
    category: 'Organization',
    hsn: '3924',
    mrp: 120,
    unitPrice: 40.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/hanger_1.jpg',
    description: 'Elegant plastic clothes hanger with a central heart design and scroll details. Pack of 6.'
  },
  {
    id: 46,
    code: 'HH046',
    name: 'Plastic Hanger (Floral Design)',
    brand: 'Plastic Craft',
    category: 'Organization',
    hsn: '3924',
    mrp: 120,
    unitPrice: 40.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/hanger_2.jpg',
    description: 'Durable clothes hanger with intricate floral and scroll-work patterns. Pack of 6.'
  },
  {
    id: 47,
    code: 'HH047',
    name: 'Plastic Hanger (Classic Design)',
    brand: 'Plastic Craft',
    category: 'Organization',
    hsn: '3924',
    mrp: 120,
    unitPrice: 40.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/hanger_3.jpg',
    description: 'Classic plastic hanger with simple floral cut-outs, highly durable. Pack of 6.'
  },
  {
    id: 48,
    code: 'HH048',
    name: 'Plastic Bucket 20L',
    brand: 'Universal',
    category: 'Bath',
    hsn: '3924',
    mrp: 495,
    unitPrice: 215.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/storage_wholesale.png',
    description: 'Durable and heavy-duty 20-litre capacity plastic bucket for household use.'
  },
  {
    id: 49,
    code: 'HH049',
    name: 'Plastic Mug Premium',
    brand: 'Universal',
    category: 'Bath',
    hsn: '3924',
    mrp: 69,
    unitPrice: 29.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/storage_wholesale.png',
    description: 'Premium quality plastic mug with an ergonomic grip handle.'
  },
  {
    id: 50,
    code: 'HH050',
    name: 'Plastic Stool Medium',
    brand: 'Universal',
    category: 'Bath',
    hsn: '3924',
    mrp: 765,
    unitPrice: 330.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/storage_wholesale.png',
    description: 'Sturdy medium-size plastic stool, ideal for bathroom and general seating.'
  },
  {
    id: 51,
    code: 'HH051',
    name: 'Laundry Basket Large',
    brand: 'Universal',
    category: 'Organization',
    hsn: '3924',
    mrp: 585,
    unitPrice: 255.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/storage_wholesale.png',
    description: 'Large ventilated laundry basket for storing and transporting clothes.'
  },
  {
    id: 52,
    code: 'HH052',
    name: 'Storage Container Set',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 1230,
    unitPrice: 535.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/container_1.jpg',
    description: 'Set of multi-purpose airtight storage containers for kitchen pantry.'
  },
  {
    id: 53,
    code: 'HH053',
    name: 'Kitchen Basket',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 375,
    unitPrice: 165.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Durable kitchen basket for storing vegetables, fruits, or tableware.'
  },
  {
    id: 54,
    code: 'HH054',
    name: 'Plastic Dustbin 20L',
    brand: 'Universal',
    category: 'Cleaning',
    hsn: '3924',
    mrp: 855,
    unitPrice: 370.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/dustbin_3.jpg',
    description: 'Convenient 20-litre open-top plastic dustbin for waste disposal.'
  },
  {
    id: 55,
    code: 'HH055',
    name: 'Floor Wiper',
    brand: 'Universal',
    category: 'Cleaning',
    hsn: '9603',
    mrp: 330,
    unitPrice: 145.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/cleaning_wholesale.png',
    description: 'Ergonomic floor wiper with a high-grade rubber blade for dry and wet surfaces.'
  },
  {
    id: 56,
    code: 'HH056',
    name: 'Broom Premium',
    brand: 'Universal',
    category: 'Cleaning',
    hsn: '9603',
    mrp: 255,
    unitPrice: 110.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/cleaning_wholesale.png',
    description: 'Premium quality soft-bristle broom for fine dust and floor sweeping.'
  },
  {
    id: 57,
    code: 'HH057',
    name: 'Mop Set Deluxe',
    brand: 'Universal',
    category: 'Cleaning',
    hsn: '9603',
    mrp: 1260,
    unitPrice: 545.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/cleaning_wholesale.png',
    description: 'Deluxe wet mop set with high absorbency microfibers and matching bucket.'
  },
  {
    id: 58,
    code: 'HH058',
    name: 'Clothes Hanger (12 pcs)',
    brand: 'Universal',
    category: 'Organization',
    hsn: '3924',
    mrp: 215,
    unitPrice: 95.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/hanger_1.jpg',
    description: 'Set of 12 durable and slim plastic clothes hangers with accessory hooks.'
  },
  {
    id: 59,
    code: 'HH059',
    name: 'Drying Rope',
    brand: 'Universal',
    category: 'Organization',
    hsn: '3924',
    mrp: 145,
    unitPrice: 65.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/cleaning_wholesale.png',
    description: 'Heavy-duty clothes drying rope, weather-resistant nylon weave.'
  },
  {
    id: 60,
    code: 'HH060',
    name: 'Plastic Water Jug',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 525,
    unitPrice: 230.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/jug_1.jpg',
    description: 'Food-grade plastic water jug with secure lid and pouring spout.'
  },
  {
    id: 61,
    code: 'HH061',
    name: 'Serving Tray',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 495,
    unitPrice: 215.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Rectangular textured serving tray with built-in grip handles.'
  },
  {
    id: 62,
    code: 'HH062',
    name: 'Cutlery Holder',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 235,
    unitPrice: 100.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Multi-compartment cutlery drainer and holder for kitchen counter.'
  },
  {
    id: 63,
    code: 'HH063',
    name: 'Vegetable Basket',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 285,
    unitPrice: 125.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Perforated plastic basket for washing and storing fresh produce.'
  },
  {
    id: 64,
    code: 'HH064',
    name: 'Kitchen Knife Set',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '8211',
    mrp: 885,
    unitPrice: 385.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Set of stainless steel kitchen knives with ergonomic handles.'
  },
  {
    id: 65,
    code: 'HH065',
    name: 'Chopping Board',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 345,
    unitPrice: 150.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Heavy-duty non-slip plastic chopping board, knife-friendly surface.'
  },
  {
    id: 66,
    code: 'HH066',
    name: 'Insulated Water Bottle',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '3924',
    mrp: 630,
    unitPrice: 275.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/kitchenware_wholesale.png',
    description: 'Double-walled insulated water bottle for keeping drinks cold or warm.'
  },
  {
    id: 67,
    code: 'HH067',
    name: 'Steel Lunch Box',
    brand: 'Universal',
    category: 'Kitchen',
    hsn: '7323',
    mrp: 795,
    unitPrice: 345.00,
    caseQty: 12,
    moqCases: 1,
    image: 'assets/lunchbox_1.jpg',
    description: 'Premium stainless steel lunch box container with leakproof secure locking clips.'
  }
];

// APPLICATION STATE
let cart = {}; // Schema: { [productId]: caseQuantity }
let selectedCategory = 'all';
let searchQuery = '';
const MIN_ORDER_CASES = 5;
const WHATSAPP_NUMBER = '919526426517'; // Wholesale Inquiry WhatsApp number
const EMAIL_ADDRESS = 'tradersprime84@gmail.com';

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartBadge();
  
  // Close drawer on pressing Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleCartDrawer(false);
      toggleMobileMenu(false);
    }
  });
});

// RENDER PRODUCTS
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';
  
  const filtered = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="cart-empty" style="grid-column: 1 / -1;">
        <i class="ti ti-search-off"></i>
        <p>No products match your search. Try adjusting filters or search term.</p>
      </div>`;
    return;
  }
  
  filtered.forEach(p => {
    const inCartQty = cart[p.id] || p.moqCases;
    const gstRate = p.gst || 18;
    
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="card-img-wrap">
        <span class="cat-badge">${p.category}</span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="tax-badge">${gstRate}% GST</span>
      </div>
      <div class="card-body">
        <div class="prod-meta-row">
          <span class="prod-code">${p.code}</span>
          <span class="prod-brand">${p.brand}</span>
        </div>
        <h4>${p.name}</h4>
        <div class="prod-pack">
          <i class="ti ti-package"></i> 
          <span>Pack: <strong>${p.caseQty} units/case</strong> (MOQ: ${p.moqCases} Case${p.moqCases > 1 ? 's' : ''})</span>
        </div>
        <div class="card-pricing">
          <div class="price-details-row">
            <div class="prod-hsn">HSN Code: <strong>${p.hsn}</strong></div>
            <span style="font-size: 11px; color: var(--color-text-muted); font-weight: 500;"><i class="ti ti-info-circle"></i> Case Packs Only</span>
          </div>
        </div>
        <div class="card-actions">
          <div class="qty-control">
            <button class="qty-btn" type="button" onclick="adjustProductQty(${p.id}, -1)">−</button>
            <input class="qty-input" type="number" id="qty-input-${p.id}" value="${inCartQty}" min="${p.moqCases}" onchange="validateInputQty(${p.id}, this)">
            <button class="qty-btn" type="button" onclick="adjustProductQty(${p.id}, 1)">+</button>
          </div>
          <button class="add-quote-btn" onclick="addProductToQuote(${p.id})">
            <i class="ti ti-shopping-cart-plus"></i> Add to Quote
          </button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

// FILTER CATEGORY
function filterCategory(cat, tabEl) {
  selectedCategory = cat;
  
  // Update Tab States
  if (tabEl) {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(t => t.classList.remove('active'));
    tabEl.classList.add('active');
  } else {
    // If called from footer/other links
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(t => {
      const onclickAttr = t.getAttribute('onclick');
      if (onclickAttr && onclickAttr.includes(`'${cat}'`)) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });
    // Smooth scroll to catalog
    const catSection = document.getElementById('products');
    if (catSection) {
      catSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  renderProducts();
}

// SEARCH HANDLER
function handleSearch() {
  searchQuery = document.getElementById('productSearch').value.trim();
  renderProducts();
}

// QUANTITY CONTROLS (PRODUCT CARD)
function adjustProductQty(id, change) {
  const input = document.getElementById(`qty-input-${id}`);
  const product = PRODUCTS.find(p => p.id === id);
  if (!input || !product) return;
  
  let currentVal = parseInt(input.value) || product.moqCases;
  let newVal = currentVal + change;
  if (newVal < product.moqCases) newVal = product.moqCases;
  
  input.value = newVal;
}

function validateInputQty(id, input) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!input || !product) return;
  
  let val = parseInt(input.value);
  if (isNaN(val) || val < product.moqCases) {
    input.value = product.moqCases;
  }
}

// MOBILE MENU
function toggleMobileMenu() {
  const drawer = document.getElementById('mobileNavDrawer');
  drawer.classList.toggle('active');
}

// TOGGLE CART DRAWER
function toggleCartDrawer(isOpen) {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartDrawerOverlay');
  
  if (isOpen) {
    drawer.classList.add('active');
    overlay.classList.add('active');
    renderCart();
  } else {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  }
}

// ADD TO QUOTE CART
function addProductToQuote(id) {
  const input = document.getElementById(`qty-input-${id}`);
  const product = PRODUCTS.find(p => p.id === id);
  if (!input || !product) return;
  
  const casesToAdd = parseInt(input.value) || product.moqCases;
  
  if (cart[id]) {
    cart[id] += casesToAdd;
  } else {
    cart[id] = casesToAdd;
  }
  
  updateCartBadge();
  
  // Show micro-animation on floating cart button
  const cartBtn = document.getElementById('openCartBtn');
  cartBtn.style.transform = 'scale(1.1)';
  setTimeout(() => {
    cartBtn.style.transform = 'scale(1)';
  }, 200);
  
  // Open cart drawer to display feedback
  toggleCartDrawer(true);
}

// UPDATE CART BADGE
function updateCartBadge() {
  const badge = document.getElementById('cartCountBadge');
  const uniqueItems = Object.keys(cart).length;
  badge.textContent = uniqueItems;
}

// RENDER CART CONTENT
function renderCart() {
  const container = document.getElementById('cartItemsList');
  container.innerHTML = '';
  
  const keys = Object.keys(cart);
  let totalItems = 0;
  let totalCases = 0;
  
  if (keys.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="ti ti-shopping-cart-x"></i>
        <p>Your Quote Builder is empty.</p>
        <p style="font-size: 12px; margin-top: 6px;">Browse our wholesale catalog and add cases of household articles to start building your quote request.</p>
      </div>`;
      
    document.getElementById('cartCheckoutForm').style.display = 'none';
    updateFooterSummary(0, 0);
    updateMovStatus(0);
    return;
  }
  
  // Render Item List
  keys.forEach(k => {
    const product = PRODUCTS.find(p => p.id === parseInt(k));
    if (!product) return;
    
    const cases = cart[k];
    const itemTotalQty = cases * product.caseQty;
    
    totalItems += itemTotalQty;
    totalCases += cases;
    
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h5><span style="font-size: 11px; background-color: var(--color-surface-soft); border: 1px solid var(--color-border); padding: 1px 4px; border-radius: 3px; margin-right: 4px; color: var(--color-primary);">${product.code}</span>${product.name}</h5>
        <div class="cart-item-meta">
          Brand: ${product.brand} · Pack: ${product.caseQty} pcs · HSN: ${product.hsn}
        </div>
        <div style="margin-top: 6px; display: flex; align-items: center; gap: 8px;">
          <div class="qty-control" style="height: 28px;">
            <button class="qty-btn" onclick="updateCartItemQty(${product.id}, -1)">−</button>
            <input class="qty-input" type="number" value="${cases}" style="width: 32px;" onchange="validateCartItemInput(${product.id}, this)">
            <button class="qty-btn" onclick="updateCartItemQty(${product.id}, 1)">+</button>
          </div>
          <span style="font-size: 12px; color: var(--color-text-muted); font-weight: 500;">Case(s) (${itemTotalQty} units)</span>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end; justify-content: center; gap: 4px;">
        <button class="cart-item-del-btn" onclick="removeCartItem(${product.id})"><i class="ti ti-trash"></i></button>
      </div>`;
    container.appendChild(itemEl);
  });
  
  // Show buyer checkout details form if cart has items
  document.getElementById('cartCheckoutForm').style.display = 'block';
  
  updateFooterSummary(totalItems, totalCases);
  updateMovStatus(totalCases);
}

// ADJUST CART QUANTITIES
function updateCartItemQty(id, change) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || !cart[id]) return;
  
  let newQty = cart[id] + change;
  if (newQty < product.moqCases) {
    // Confirm before removing
    removeCartItem(id);
  } else {
    cart[id] = newQty;
    renderCart();
  }
}

function validateCartItemInput(id, input) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || !input) return;
  
  let val = parseInt(input.value);
  if (isNaN(val) || val < product.moqCases) {
    cart[id] = product.moqCases;
  } else {
    cart[id] = val;
  }
  renderCart();
}

// REMOVE CART ITEM
function removeCartItem(id) {
  delete cart[id];
  updateCartBadge();
  renderCart();
}

// CLEAR CART
function clearQuoteCart() {
  if (confirm('Are you sure you want to clear your current wholesale quote request?')) {
    cart = {};
    updateCartBadge();
    renderCart();
  }
}

// UPDATE FOOTER SUMMARY
function updateFooterSummary(items, cases) {
  document.getElementById('cartTotalItems').textContent = `${items} unit${items !== 1 ? 's' : ''}`;
  document.getElementById('cartTotalCases').textContent = `${cases} case${cases !== 1 ? 's' : ''}`;
}

// UPDATE MINIMUM ORDER VALUE PROGRESS
function updateMovStatus(totalCases) {
  const statusBar = document.getElementById('movStatusBar');
  const fill = document.getElementById('movProgressFill');
  const valText = document.getElementById('movStatusVal');
  const alertMsg = document.getElementById('movAlertMsg');
  const waBtn = document.getElementById('whatsappSubmitBtn');
  const emBtn = document.getElementById('emailSubmitBtn');
  
  const percentage = Math.min(100, (totalCases / MIN_ORDER_CASES) * 100);
  fill.style.width = `${percentage}%`;
  valText.textContent = `${totalCases} / ${MIN_ORDER_CASES} Cases`;
  
  if (totalCases >= MIN_ORDER_CASES) {
    statusBar.className = 'mov-status-bar valid';
    alertMsg.innerHTML = '<i class="ti ti-circle-check"></i> Wholesale order minimum threshold met!';
    waBtn.disabled = false;
    emBtn.disabled = false;
  } else {
    statusBar.className = 'mov-status-bar';
    const remaining = MIN_ORDER_CASES - totalCases;
    alertMsg.innerHTML = `<i class="ti ti-alert-triangle"></i> Add <strong>${remaining}</strong> more case${remaining !== 1 ? 's' : ''} for wholesale ordering`;
    waBtn.disabled = true;
    emBtn.disabled = true;
  }
}

// SUBMIT WHOLESALE QUOTE (WhatsApp / Email Integration)
function submitQuote(channel) {
  // Validate forms
  const name = document.getElementById('cartBuyerName').value.trim();
  const store = document.getElementById('cartStoreName').value.trim();
  const location = document.getElementById('cartDeliveryLoc').value.trim();
  
  if (!name || !store || !location) {
    alert('Please fill out all Retailer Details (Name, Store, Location) before submitting your quote request.');
    return;
  }
  
  const keys = Object.keys(cart);
  if (keys.length === 0) return;
  
  let totalCases = 0;
  let itemsListText = '';
  let emailBodyItems = '';
  
  keys.forEach((k, index) => {
    const product = PRODUCTS.find(p => p.id === parseInt(k));
    if (!product) return;
    
    const cases = cart[k];
    const itemTotalQty = cases * product.caseQty;
    
    totalCases += cases;
    
    itemsListText += `${index + 1}. [${product.code}] ${product.name} (${product.brand})\n   - Qty: ${cases} case(s) (${itemTotalQty} units)\n\n`;
    emailBodyItems += `${index + 1}. [${product.code}] ${product.name} (${product.brand})%0D%0A   - Qty: ${cases} case(s) (${itemTotalQty} units)%0D%0A%0D%0A`;
  });
  
  if (channel === 'whatsapp') {
    // Generate WhatsApp text
    const welcome = `*WHOLESALE INQUIRY — PRIME TRADERS, CHALAI*`;
    const details = `*Buyer Name:* ${name}\n*Store / Business:* ${store}\n*Delivery Location:* ${location}\n*Total Case Packs:* ${totalCases} cases`;
    const itemsHeader = `*Requested Articles:*`;
    
    const fullMessage = `${welcome}\n\n${details}\n\n${itemsHeader}\n\n${itemsListText}Please contact me to discuss wholesale pricing invoice, stock availability, and shipping logistics.`;
    
    const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(fullMessage)}`;
    window.open(waUrl, '_blank');
  } else if (channel === 'email') {
    // Generate mailto link
    const subject = `Wholesale Inquiry - ${store} (${location})`;
    
    const emailBody = `WHOLESALE INQUIRY — PRIME TRADERS, CHALAI%0D%0A%0D%0A` +
                      `Buyer Name: ${name}%0D%0A` +
                      `Store / Business: ${store}%0D%0A` +
                      `Delivery Location: ${location}%0D%0A` +
                      `Total Case Packs: ${totalCases} cases%0D%0A%0D%0A` +
                      `Requested Articles:%0D%0A%0D%0A${emailBodyItems}` +
                      `Please email me the wholesale pricing catalog, availability, and logistical shipping options.%0D%0A%0D%0A` +
                      `Regards,%0D%0A${name}`;
                      
    const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${emailBody}`;
    window.location.href = mailtoUrl;
  }
  
  alert('Your wholesale request has been compiled! The application will now redirect you.');
}

// INQUIRY FORM SUBMISSION
function handleInquirySubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('iqName').value.trim();
  const phone = document.getElementById('iqPhone').value.trim();
  const store = document.getElementById('iqStore').value.trim();
  const message = document.getElementById('iqMessage').value.trim();
  
  if (!name || !phone || !store) return;
  
  // Format inquiry message for WhatsApp redirect option or simple success notification
  const greeting = `*QUICK WHOLESALE INQUIRY — PRIME TRADERS, CHALAI*`;
  const info = `*Name:* ${name}\n*Phone:* ${phone}\n*Business:* ${store}\n*Message:* ${message || 'No additional message.'}`;
  const text = `${greeting}\n\n${info}`;
  
  const confirmRedirect = confirm('Would you like to send this inquiry directly to Shafiq Shah via WhatsApp for a faster response?');
  if (confirmRedirect) {
    const waUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  } else {
    alert('Thank you! Your inquiry has been submitted. Our team will contact you shortly at ' + phone);
    document.getElementById('quickInquiryForm').reset();
  }
}
