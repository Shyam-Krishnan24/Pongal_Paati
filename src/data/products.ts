import { Product, Order, InventoryAlert, Customer, Coupon, Review } from '../types';

export const initialProducts: Product[] = [
  {
    id: 'classic-sakkarai-pongal',
    name: 'Classic Sakkarai Pongal',
    category: 'classic',
    basePrice: 250,
    rating: 4.8,
    reviewCount: 124,
    description: 'Our signature heirloom recipe. Perfectly balanced sweetness with jaggery, moong dal, and a touch of cardamom.',
    theTradition: 'A quintessential Traditional Tamil sweet, our Classic Sakkarai Pongal is a labor of love. Slow-cooked to perfection, we blend newly harvested raw rice with roasted yellow moong dal, simmering it gently in a rich broth of dark, unrefined palm jaggery. The dish is finished with a generous pour of pure, aromatic desi ghee, and studded with golden cashews and plump raisins lightly fried to a crisp.\n\nIt evokes the spirit of the harvest festival, bringing the warmth of a grandmother\'s kitchen straight to your dining table. Every spoonful is a sweet, textured journey through generations of South Indian culinary heritage.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4LfIc3tx57ffmEZghmZ4FpZFcPbrfLkBNFP8arr5A1et3d98Mt4ge2GE1A8Sm9pCPoo9CTSUm4KLOBx16Xn_0fG29fUWRags6YJWnSBJgOhF4b7bSLmqhRWr0m896SChdZonPQUmVYzgcm40mAYlBZBD5XuGHHN0ligH9c8Qe6AJeYb4JJD-B13oe3WNi2bw9T2SFc50RuLNb6G6OPaOeuuvA0fdL-EEiUSLKlmuFawqmOG4ci3uP_Q',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmQGw-f6hTVOZAGKxLhGIIeBk5-VOuNnHEUIrKmXYpNac4Y5odKsf_94V-nXYdLojkhK23spWAdjJBS4tx1X2S25JuQm7JbAj4ZvLFcpBLdBBwOACFkQr9vGLDDfTzhbusqHmySD-qcT4J6mDOcC3UAFJ6lWmlRyTFyFzuqci4DFtfD04RFl2LcFMWOyMyALFZPzmImZk0DMvo-GIkIN5VLg5Ufa9CsfRVs2Uk1wgrNGG6sWndFXo2BA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDACtlDKDLNJv5g4TF1HOmSQn5Geu2sKQWQQb8bNV3gE1i-mPr7gyQWXMfZsWU0ioxlT3go6Nyi9nLY7K0hc0YtiA5iY8lHRf_zziNz0cLRpXJ0NImLwUi9yo6BRRS2cLf3T8cQ6r413M1lAEfN87nwNNz7gwpCV-TggfE7AE8-Y3ElGEARRM98lnnlHw2mWyzjdPCoz7BEYBHW0oc_IQNH2WWcHINSLgY6fLUGvSpXPCBQeOczQPr0Fw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHRv_Exck6VyfTSTDC48R3_vPE9Z1s028lonItEiwj-oUsInNiF3CYURjZ4VGf0tCrvbphsLOzua5k7Z7AGdEzJ6nmkRtiTtKk0y8m4AKNO3VK7WU9mfJjTPZqFeTVCMETbiY6TNpmkCv0Hm1Hb_rapfUl3q2nAfFVS8XaQv4J2qqdCQSgh1jDq_APutHkLF4sHDgs10Akw3pi33MfgPkn4bxcFy-N_wkWr8b_piMZUl47KebzCZiUHg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCjf6N_mhsWalzbLqJOIPWwTeILdkmET9u-YFZQ6nkHOuwSHCBPoDIuExrindTqM74LPkaLQJGqq4K864-9RSx62UmbdiyZJqd3iBXafc6fVwYyM0qCJT1fP2IxsDibN_j0YxB7uFL_lv0zRAw-RqHhenbFTzXrdvkxWUB9_jcnohHJ8JDICQj3KsNLaa-lExT6yvKuWqXIiXEJ5EDkORVFo4cR66qc3S0GrEWhM5kNAnWJ5UuKu_DP5w'
    ],
    weights: [
      { label: '250g', price: 250 },
      { label: '500g', price: 450, isDefault: true },
      { label: '1kg', price: 850 }
    ],
    ingredients: [
      'Raw Rice (Pachai Arisi)',
      'Yellow Moong Dal (Paasi Paruppu)',
      'Dark Organic Jaggery (Vellam)',
      'Pure Desi Ghee (Nattu Pasu Nei)',
      'Green Cardamom (Elakkai)',
      'Roasted Cashews & Raisins (Mundhiri & Drakshai)'
    ],
    allergenInfo: 'Contains tree nuts (cashews) and dairy (ghee). Prepared in a traditional kitchen facility that also processes sesame, peanuts, and wheat.',
    nutrition: {
      servingSize: '100g',
      calories: '320 kcal',
      carbs: 58,
      protein: 6,
      fat: 8,
      sugar: 24
    },
    stockCount: 48,
    isFeatured: true
  },
  {
    id: 'premium-ghee-sakkarai-pongal',
    name: 'Premium Ghee Sakkarai Pongal',
    category: 'premium',
    basePrice: 450,
    rating: 4.9,
    reviewCount: 98,
    tag: 'Bestseller',
    tagType: 'secondary',
    description: 'Decadently rich. Made with extra pure desi ghee, premium whole cashews, and superior quality jaggery.',
    theTradition: 'Crafted for those who relish the uncompromising indulgence of traditional South Indian feasts. We double the quantity of slow-simmered golden cow ghee and top it with hand-selected jumbo cashews and golden sultanas fried in fragrant cardamoms and edible camphor.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHZpS28sq9qdiUhSmTjKGxKP3PYYOWlreqgyJ3elyaZUlXhqEIuqwIH9ZffEXvf4cWxSPFpMX7o9KtMV3rqdTz-Ti2sNEAvfCTShyUVXtEa_KSUEONXsp-eHTnjg-MgeJUf37OAHu-MqxqbRer9UoUOb16Robq6KN3DO9AyE9m3HO32xHCLRveoZzmDn-ToLENvBfB0E1CaKSo4ZPqW8sRZ7IkFDz75uJjo_cLvg3kq26dkpt1si1BWg',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHZpS28sq9qdiUhSmTjKGxKP3PYYOWlreqgyJ3elyaZUlXhqEIuqwIH9ZffEXvf4cWxSPFpMX7o9KtMV3rqdTz-Ti2sNEAvfCTShyUVXtEa_KSUEONXsp-eHTnjg-MgeJUf37OAHu-MqxqbRer9UoUOb16Robq6KN3DO9AyE9m3HO32xHCLRveoZzmDn-ToLENvBfB0E1CaKSo4ZPqW8sRZ7IkFDz75uJjo_cLvg3kq26dkpt1si1BWg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDACtlDKDLNJv5g4TF1HOmSQn5Geu2sKQWQQb8bNV3gE1i-mPr7gyQWXMfZsWU0ioxlT3go6Nyi9nLY7K0hc0YtiA5iY8lHRf_zziNz0cLRpXJ0NImLwUi9yo6BRRS2cLf3T8cQ6r413M1lAEfN87nwNNz7gwpCV-TggfE7AE8-Y3ElGEARRM98lnnlHw2mWyzjdPCoz7BEYBHW0oc_IQNH2WWcHINSLgY6fLUGvSpXPCBQeOczQPr0Fw'
    ],
    weights: [
      { label: '250g', price: 280 },
      { label: '500g', price: 450, isDefault: true },
      { label: '1kg', price: 890 }
    ],
    ingredients: [
      'Heritage Ponni Rice',
      'Split Yellow Moong Dal',
      'Organic Palm Sugar & Marayoor Jaggery',
      'Pure A2 Cow Desi Ghee (Extra Pour)',
      'Hand-Selected Whole Cashews',
      'Afghan Golden Raisins',
      'Aromatic Cardamom & Nutmeg'
    ],
    allergenInfo: 'Contains dairy (cow ghee) and tree nuts (cashews).',
    nutrition: {
      servingSize: '100g',
      calories: '360 kcal',
      carbs: 54,
      protein: 7,
      fat: 14,
      sugar: 22
    },
    stockCount: 35,
    isFeatured: true
  },
  {
    id: 'festival-sakkarai-pongal',
    name: 'Festival Sakkarai Pongal',
    category: 'festival',
    basePrice: 800,
    rating: 5.0,
    reviewCount: 76,
    description: 'Crafted specifically for auspicious occasions and offerings. Prepared with utmost sanctity and traditional methods.',
    theTradition: 'Cooked in consecrated bronze urns (Uruli) adhering to age-old rituals. Infused with pure Pachai Karpooram (edible camphor), saffron strands from Kashmir, and sweet golden dry fruits.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXcGMXrHBz7HPxRm6m6sp-881rIfCEd8zpBOosn2vxqVDmhgV9Qa_hD2P4ppF4DRnVrCpKMiDCvUz3KuCVaoxdKGl0FGLqDCHEilvJU-op5ZMGZbjbaz6FwN3og6VlyoSJJDD38487iJRCjdWRfnfdSjwkm_Nrs14XjwgShSBuwkHBfMoyqDFNOpV7FpD_NGPia36Rrhdtbf2vu0t0kxnfAcLibbz-Z36n0O9E7wYIGnN4a6djOvYGFg',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDXcGMXrHBz7HPxRm6m6sp-881rIfCEd8zpBOosn2vxqVDmhgV9Qa_hD2P4ppF4DRnVrCpKMiDCvUz3KuCVaoxdKGl0FGLqDCHEilvJU-op5ZMGZbjbaz6FwN3og6VlyoSJJDD38487iJRCjdWRfnfdSjwkm_Nrs14XjwgShSBuwkHBfMoyqDFNOpV7FpD_NGPia36Rrhdtbf2vu0t0kxnfAcLibbz-Z36n0O9E7wYIGnN4a6djOvYGFg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAuG6fSKaomP1dXs-9KY673uRMpBhyKQ_rs7adf68lII7SYgPKI7oXPWNPOETeM2i6k-S9H3mOln-Tlb78YPKVAycX_oSnjTxH5P2qAjZvGoNkE4h8zqaLN7vxLiZE841AbrtsVEnVAISlMKALkH9ec3w0qzgHsiR7UMa7u0cBE3tZMEsOF2c4cOofulJ_jjmiQwpH_8ltDFJspogsXDewlwOG7P69XZ9ubJzFI1RYrg0ScAbsczCGARg'
    ],
    weights: [
      { label: '1kg (Standard)', price: 800, isDefault: true },
      { label: '2kg (Pooja Special)', price: 1550 }
    ],
    ingredients: [
      'Hand-pounded Temple Rice',
      'Roasted Green Gram Dal',
      'Organic Palm Jaggery',
      'Pure Vedic Desi Ghee',
      'Kashmiri Saffron (Kumkumapoo)',
      'Edible Camphor (Pachai Karpooram)',
      'Cashews, Raisins, Cardamom'
    ],
    allergenInfo: 'Contains dairy and tree nuts.',
    nutrition: {
      servingSize: '100g',
      calories: '345 kcal',
      carbs: 56,
      protein: 6.5,
      fat: 11,
      sugar: 23
    },
    stockCount: 20,
    isFeatured: true
  },
  {
    id: 'family-pack',
    name: 'Family Pack',
    category: 'classic',
    basePrice: 700,
    rating: 4.8,
    reviewCount: 64,
    description: 'Perfect for large gatherings and family functions. The same authentic taste in generous quantities.',
    theTradition: 'Designed for family celebrations, poojas, housewarmings, and festive reunions. Packaged warmly in insulated food-safe containers to preserve temperature and texture.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDu-ugdXMg_AqaCImLuRL6WAOI0_dq4K2X3ZGToGBeifM094ncGpOHb6u-uua5ulOtQccCuDAwk8A1AW_q2dqYZ2PPM3MX_HTGjBTPXEdeNAvxvp-rdWTyUK6lrUSGZ6gEbFYpdujAXyMnigzXVDU8dJ84Zhg87uZd7Xrl5Vv6zo1V8dEPFL5elFg4Ndy57NUVk-yEgiGoLQOBoGTL-piNVGBfrJjbcidt9dLuZjz4WkgyaoLlIcAU5SQ',
    weights: [
      { label: '1kg', price: 700, isDefault: true },
      { label: '2kg', price: 1350 },
      { label: '5kg', price: 3200 }
    ],
    ingredients: [
      'Raw Rice',
      'Yellow Moong Dal',
      'Natural Jaggery',
      'Pure Ghee',
      'Cardamom',
      'Roasted Cashews & Raisins'
    ],
    allergenInfo: 'Contains dairy and tree nuts.',
    nutrition: {
      servingSize: '100g',
      calories: '320 kcal',
      carbs: 58,
      protein: 6,
      fat: 8,
      sugar: 24
    },
    stockCount: 15
  },
  {
    id: 'pongal-gift-box',
    name: 'Pongal Gift Box',
    category: 'gift',
    basePrice: 1200,
    rating: 4.9,
    reviewCount: 88,
    tag: 'Ideal for Gifting',
    tagType: 'tertiary',
    description: 'Share the tradition. Our premium Sakkarai Pongal elegantly packed in decorative heirloom boxes, perfect for festive gifting.',
    theTradition: 'An exquisite gift set featuring decorative terracotta containers, brass spoons, hand-rolled incense, and our finest jaggery sweets crafted in gold foil stamped Kolam boxes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzkcdeo-hXx0o9w6nURrDb2kqD2hVCkAgarfCO3m8-jCxATqYrgTSUtKA3IbjoEzdHQwdYB1Ei8yk6xAU9eQQs_K1tMWBFn22o61BjJCVI8Ev6i8N8RSCrI_u133GdipLaTbMfOi_lykobSWetQeUjnQ1-weIGDJ9Z9XfySGEsUh50egKIX8Me8UlKNUcUyd11AMnVL7gO71S6c3NCMvWK8weCuVuAH-9Xuskfy30mq2lQCTo72Z1udg',
    weights: [
      { label: 'Signature Gift Box (1kg Assorted + Clay Pots)', price: 1200, isDefault: true },
      { label: 'Royal Heirloom Brass Box (2kg)', price: 2400 }
    ],
    ingredients: [
      'Premium Sakkarai Pongal',
      'Mini Adhirasam Assortment',
      'Roasted Cashews in Pure Ghee',
      'Traditional Brass Diya & Kolam Card'
    ],
    allergenInfo: 'Contains dairy and nuts.',
    nutrition: {
      servingSize: '100g',
      calories: '340 kcal',
      carbs: 55,
      protein: 6.8,
      fat: 10,
      sugar: 23
    },
    stockCount: 22
  },
  {
    id: 'millet-sakkarai-pongal',
    name: 'Millet Sakkarai Pongal',
    category: 'premium',
    basePrice: 520,
    rating: 4.8,
    reviewCount: 42,
    description: 'A healthier twist on tradition, crafted with nutrient-rich foxtail millet and organic country sugar.',
    theTradition: 'Celebrating ancient South Indian grains. We replace polished white rice with unpolished, calcium-rich foxtail millet (Thinai), slow-cooked in natural palm jaggery with cold-pressed ghee.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1ojmhLxTN3M-cdxMNADYCWdyWp5qxtrEhT5u5ohZQPOOZ1oYm-PX8M6DpaAgcsJmBeqHs6Go6kMjfJSiLh2doP2NpjAx3Ou04FVSBKcIMhNaCSTk1LKFnZyukSad_lAzv3ReRbunpanmZl2-BOXP1mXWOpMcbl2o5cgF_Ulma6u380E89QCI9rxgrDN5VyTtPEtLIji-f8J5N9T8l8saY2_gBgloBXWRlYoiZd3N0Ch4GUwrHeDgFDw',
    weights: [
      { label: '250g', price: 290 },
      { label: '500g', price: 520, isDefault: true },
      { label: '1kg', price: 980 }
    ],
    ingredients: [
      'Organic Foxtail Millet (Thinai)',
      'Yellow Moong Dal',
      'Country Nattu Sakkarai',
      'A2 Desi Cow Ghee',
      'Almonds & Cashews'
    ],
    allergenInfo: 'Contains tree nuts and dairy.',
    nutrition: {
      servingSize: '100g',
      calories: '280 kcal',
      carbs: 48,
      protein: 8.5,
      fat: 6,
      sugar: 18
    },
    stockCount: 28,
    isFeatured: true
  },
  {
    id: 'festive-special-box',
    name: 'Festive Special Box',
    category: 'festival',
    basePrice: 750,
    rating: 5.0,
    reviewCount: 57,
    description: 'The ultimate indulgence, loaded with extra dry fruits, a hint of edible camphor, and pure A2 ghee.',
    theTradition: 'Handcrafted exclusively for grand harvest rituals and celebration platters. Infused with royal dry fruit blends and cooked over traditional clay stoves for a smoky, caramelized essence.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuG6fSKaomP1dXs-9KY673uRMpBhyKQ_rs7adf68lII7SYgPKI7oXPWNPOETeM2i6k-S9H3mOln-Tlb78YPKVAycX_oSnjTxH5P2qAjZvGoNkE4h8zqaLN7vxLiZE841AbrtsVEnVAISlMKALkH9ec3w0qzgHsiR7UMa7u0cBE3tZMEsOF2c4cOofulJ_jjmiQwpH_8ltDFJspogsXDewlwOG7P69XZ9ubJzFI1RYrg0ScAbsczCGARg',
    weights: [
      { label: '500g (Festive Tin)', price: 420 },
      { label: '1kg (Silk Platter Box)', price: 750, isDefault: true }
    ],
    ingredients: [
      'Heritage Sona Masoori Rice',
      'Split Moong Dal',
      'Dark Palm Jaggery',
      'A2 Ghee',
      'Cashews, Raisins, Almond slivers',
      'Edible Silver Leaf garnish'
    ],
    allergenInfo: 'Contains dairy and tree nuts.',
    nutrition: {
      servingSize: '100g',
      calories: '350 kcal',
      carbs: 55,
      protein: 7,
      fat: 12,
      sugar: 23
    },
    stockCount: 18,
    isFeatured: true
  },
  {
    id: 'classic-adhirasam-box',
    name: 'Classic Adhirasam Box',
    category: 'classic',
    basePrice: 350,
    rating: 4.9,
    reviewCount: 52,
    description: 'Traditional deep-fried jaggery pastry with a crisp outer crust and a chewy, aromatic interior.',
    theTradition: 'A centuries-old delicacy from Thanjavur. Fermented rice dough gently kneaded with caramelized jaggery syrup and fried in fresh ghee.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvQBkzk88943EsHU0iEl6Sz40cz9CPG8KulLTh61634bEeyN04ec49zHY9U8ljGE6uCzmTeB7Lzr82vC3RixtTZv5itqSPHV2j0x9siFMgnyfkoD7IQODU-g79912TAngfReIoa36LXLD_l-_ND4HBFs5mCM1TUx2o7r224x2WVjv1CfZlmGxSSxvKoz_bwakkBAI6EfQwZQqWZE6GOBFPwnJpV85MFLlstEEdRi4hImZ3DVge1E3GZg',
    weights: [
      { label: 'Box of 6 (300g)', price: 350, isDefault: true },
      { label: 'Box of 12 (600g)', price: 680 }
    ],
    ingredients: ['Raw Rice Flour', 'Dark Palm Jaggery', 'Pure Ghee', 'Dry Ginger (Sukku)', 'Cardamom'],
    allergenInfo: 'Contains dairy (ghee).',
    nutrition: {
      servingSize: '1 piece (50g)',
      calories: '190 kcal',
      carbs: 32,
      protein: 2,
      fat: 7,
      sugar: 15
    },
    stockCount: 24
  },
  {
    id: 'grandmas-mango-pickle',
    name: "Grandma's Mango Pickle (Maangai Oorugai)",
    category: 'classic',
    basePrice: 250,
    rating: 4.9,
    reviewCount: 91,
    description: 'Sun-cured raw sour mangoes steeped in cold-pressed sesame oil, roasted mustard, and red chillies.',
    theTradition: 'Prepared each summer by grandmother using heirloom earthen barnis (Jaadi). Naturally preserved without chemicals or artificial additives.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOp73PiByaR7yI7Ry_iourTqL6Zy-6kypZGCg2W82JUBoMEvw0lnd5pAhMXNSx4CO6KNfON6glhzp5UZKv9325yDipbg9HLG8dYcATa3-LqhtZEQowyw0rX9NvaL8L70pl9cLQE5xHSVTp0Vi6MQ4aHUq0zkYUIhZ6rrS636xjxsAAyFgIIWaeH0W3mmttUxr4SRosv2_4UVnU1tFg80ApKNwSSiKgj1YmHM_c12EEFgmnqFuCG-BjqA',
    weights: [
      { label: '350g Jar', price: 250, isDefault: true },
      { label: '700g Ceramic Jar', price: 480 }
    ],
    ingredients: ['Fresh Raw Country Mangoes', 'Cold-pressed Sesame Oil (Nallennai)', 'Kashmiri Red Chilli', 'Fenugreek', 'Mustard', 'Rock Salt', 'Asafoetida (Hing)'],
    allergenInfo: 'Contains mustard and sesame.',
    nutrition: {
      servingSize: '15g',
      calories: '35 kcal',
      carbs: 2,
      protein: 0.5,
      fat: 3,
      sugar: 0
    },
    stockCount: 15
  }
];

export const initialOrders: Order[] = [
  {
    id: '#ORD-092',
    customerName: 'Anita Lakshmi',
    email: 'anita.lakshmi@gmail.com',
    phone: '+91 98401 23456',
    address: '14, Karpagam Avenue, R.A. Puram',
    city: 'Chennai',
    date: 'Oct 24, 2023',
    amount: 2450,
    status: 'Delivered',
    items: [
      { productName: 'Classic Adhirasam Box', weight: 'Box of 12 (600g)', qty: 2, price: 1360 },
      { productName: 'Festival Sakkarai Pongal', weight: '1kg (Standard)', qty: 1, price: 800 },
      { productName: "Grandma's Mango Pickle", weight: '350g Jar', qty: 1, price: 250 }
    ]
  },
  {
    id: '#ORD-093',
    customerName: 'Rajesh Kumar',
    email: 'rajesh.k@outlook.com',
    phone: '+91 99400 87654',
    address: '88, 4th Main Road, Indiranagar',
    city: 'Bengaluru',
    date: 'Oct 24, 2023',
    amount: 1800,
    status: 'Shipped',
    items: [
      { productName: 'Premium Ghee Sakkarai Pongal', weight: '1kg', qty: 2, price: 1780 }
    ]
  },
  {
    id: '#ORD-094',
    customerName: 'Meera Iyer',
    email: 'meera.iyer@yahoo.co.in',
    phone: '+91 97890 12345',
    address: '42, Temple Road, Malleswaram',
    city: 'Bengaluru',
    date: 'Oct 25, 2023',
    amount: 3200,
    status: 'Pending',
    items: [
      { productName: 'Pongal Gift Box', weight: 'Royal Heirloom Brass Box (2kg)', qty: 1, price: 2400 },
      { productName: 'Classic Sakkarai Pongal', weight: '1kg', qty: 1, price: 850 }
    ]
  },
  {
    id: '#ORD-095',
    customerName: 'Srinivas R.',
    email: 'srinivas.r@gmail.com',
    phone: '+91 94440 98712',
    address: '22, North Mada Street, Mylapore',
    city: 'Chennai',
    date: 'Oct 25, 2023',
    amount: 950,
    status: 'Pending',
    items: [
      { productName: 'Classic Sakkarai Pongal', weight: '500g', qty: 1, price: 450 },
      { productName: "Grandma's Mango Pickle", weight: '350g Jar', qty: 2, price: 500 }
    ]
  }
];

export const initialInventoryAlerts: InventoryAlert[] = [
  {
    id: 'inv-1',
    name: 'Filter Coffee Decoction',
    type: 'critical',
    message: 'Only 5 bottles remaining',
    currentStock: 5,
    threshold: 15
  },
  {
    id: 'inv-2',
    name: 'Classic Mysore Pak',
    type: 'warning',
    message: 'Stock low: 12 boxes left',
    currentStock: 12,
    threshold: 20
  },
  {
    id: 'inv-3',
    name: 'Mango Thokku Pickle',
    type: 'warning',
    message: 'Stock low: 15 jars left',
    currentStock: 15,
    threshold: 25
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Anita Lakshmi',
    email: 'anita.lakshmi@gmail.com',
    phone: '+91 98401 23456',
    ordersCount: 8,
    totalSpent: 18450,
    joinedDate: 'Jan 2023',
    city: 'Chennai'
  },
  {
    id: 'cust-2',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@outlook.com',
    phone: '+91 99400 87654',
    ordersCount: 5,
    totalSpent: 9200,
    joinedDate: 'Mar 2023',
    city: 'Bengaluru'
  },
  {
    id: 'cust-3',
    name: 'Meera Iyer',
    email: 'meera.iyer@yahoo.co.in',
    phone: '+91 97890 12345',
    ordersCount: 12,
    totalSpent: 27800,
    joinedDate: 'Aug 2022',
    city: 'Bengaluru'
  },
  {
    id: 'cust-4',
    name: 'Srinivas R.',
    email: 'srinivas.r@gmail.com',
    phone: '+91 94440 98712',
    ordersCount: 3,
    totalSpent: 4250,
    joinedDate: 'Sep 2023',
    city: 'Chennai'
  },
  {
    id: 'cust-5',
    name: 'Deepa Sundaram',
    email: 'deepa.s@gmail.com',
    phone: '+91 98840 55678',
    ordersCount: 6,
    totalSpent: 14600,
    joinedDate: 'Nov 2022',
    city: 'Coimbatore'
  }
];

export const initialCoupons: Coupon[] = [
  {
    id: 'coup-1',
    code: 'HEIRLOOM10',
    discountPercent: 10,
    minOrder: 500,
    expiryDate: 'Dec 31, 2024',
    usageCount: 142,
    isActive: true
  },
  {
    id: 'coup-2',
    code: 'PONGALFEST',
    discountPercent: 15,
    minOrder: 1000,
    expiryDate: 'Jan 20, 2025',
    usageCount: 89,
    isActive: true
  },
  {
    id: 'coup-3',
    code: 'PAATILOVE',
    discountPercent: 20,
    minOrder: 1500,
    expiryDate: 'Nov 15, 2024',
    usageCount: 45,
    isActive: true
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    productName: 'Classic Sakkarai Pongal',
    customerName: 'Kaveri Narayanan',
    rating: 5,
    comment: 'Takes me straight back to my patti’s kitchen in Kumbakonam. The fragrance of cardamom and pure cow ghee is unbeatable!',
    date: '2 days ago',
    verified: true
  },
  {
    id: 'rev-2',
    productName: 'Premium Ghee Sakkarai Pongal',
    customerName: 'Venkatesh R.',
    rating: 5,
    comment: 'The ghee quality is extraordinary. Fresh, rich, and not overly sweet. Ordering more for Navratri.',
    date: '1 week ago',
    verified: true
  },
  {
    id: 'rev-3',
    productName: 'Pongal Gift Box',
    customerName: 'Shalini Murugan',
    rating: 5,
    comment: 'The clay packaging and kolam box design blew away our clients during Diwali. Pure luxury heritage.',
    date: '2 weeks ago',
    verified: true
  }
];
