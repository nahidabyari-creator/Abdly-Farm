import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'indoor', name: 'Indoor Plants', icon: 'home_work', path: '/plants' },
  { id: 'outdoor', name: 'Outdoor Plants', icon: 'park', path: '/plants' },
  { id: 'fruit', name: 'Fruit Trees', icon: 'eco', path: '/plants' },
  { id: 'palms', name: 'Palms', icon: 'potted_plant', path: '/plants' },
  { id: 'rabbits', name: 'Rabbits', icon: 'pets', path: '/animals' },
  { id: 'dogs', name: 'Dogs', icon: 'pest_control', path: '/animals' },
  { id: 'livestock', name: 'Livestock', icon: 'agriculture', path: '/animals' },
  { id: 'accessories', name: 'Farm Shop', icon: 'shopping_bag', path: '/accessories' },
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'majdool',
    name: 'Majdool Date Palm',
    category: 'Palms',
    price: 'KWD 45.000',
    description: 'Size: 1.5m - 2m Height',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAit8Htkk6WElEAcf9eqkJLtJPd1vihEslAwHqUrkBhTG39YwOH9zaho1Uqym18gP6qShqdpp7kI14tWH2v8DKSGpKDzmxoG6lWeJfetbkBX17TjRFU7v-6cTy-WTsoNJ12fbeuD2yYwExBzQ5t1fUp_KU5YUKO9f79CUmAOAvB2hX4PEUfYyvUOXmQn0LIRRAfxFqpAvyZ8VGkZ1I0xx4yJlOT8tI-hZtZzn4aS0B6-LQtg03T9yk-CLdFidOxaDECXabpuy64Kkk',
    badge: 'Premium',
    badgeType: 'premium'
  },
  {
    id: 'a1',
    name: 'Netherland Dwarf Rabbit',
    category: 'Rabbits',
    price: 'KWD 12.000',
    description: 'Pure Breed - 3 Months Old',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDszqwG0j7XUTNFWhXYtkBYyQdaex1fKRIX6TQj-4617Ren5i_AsrOUpizS3frC_26jwf55eahCnNKgj3UC4HkZSA7oU2rfulN7U5mB1252owHmoLeZcRhehzXy7wf8NdtSBBh_zN5MYrnjp7uTiXOAXMFnWpF56ytiWWaDIqbrrDWQzDmTogeNwvlDyjGRYJ0GI1gcREBe_Y0Jhhxaxlldw_k3wB-jWvQAT-6JQUbB8N2Vefs64edFwLi-KyDfmv5Xv6SXN68VFcg',
  },
  {
    id: 'figs',
    name: 'Fresh Abdali Figs',
    category: 'Fruit',
    price: 'KWD 2.500',
    description: '1kg Basket - Naturally Sweet',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxQ8VSv3pSKYwcET-oKOUE_lAZfsGsWyD-xcRRSazPfyQXq5I5vM1wIsOKuP16T37M_hFvNXbd001ooeWH5Ap4x-6jeEzwZAUMBjG2DOqyBhfErEQlwXC57TLN9r5yjO_Q3AdqEzYl17B9TOCSy3H2nOJaeG7Z31dOBxMqGHfSxn8MLkPPhmt1r3VnhAkIkd9UlDC78nvL85Xz2QTneaU-0AmRZarqtbdoXgKKadfEYu9hHWKBwdzjtCn6qAbNjuvQc5rVXvqMHa0',
    badge: 'Harvested Today',
    badgeType: 'harvested'
  },
  {
    id: 'broc',
    name: 'Organic Broccoli',
    category: 'Vegetables',
    price: 'KWD 0.950',
    description: 'Direct from Farm - Organic',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_Q-0skhQDu5NZ6e2878l29Hftc1mmNRfOMmJJc9V6agwU9Nk3Iif1Tq_acvQGXSt1NrhfKyZp2bVmD8adfLRKFSd4fzkQlC0H7L1sSSKCzNxo3ogd2VoyDe9QCS_jECSOcbmqZvZlWarKORXz4oAiEi0xYQTn71MfkcdhJhaOAktH3_DeShb607zwmMwRtgCmGMX2dWht5CEB5b_HSN_lP-i8FNVo88LgH0Bq28C67LreX58L7sFzEWnITI0whRmvZSw18AV58O0',
  }
];

export const PLANT_PRODUCTS: Product[] = [
  {
    id: 'fig',
    name: 'Local Fig Tree',
    category: 'Fruit Trees',
    description: 'Highly productive, sun-loving varieties adapted to local climate.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5MGgx6U1MTR4FYPEgGt7AOEuv9GDW4OxPI-gtjUObWyLMv_5A-SYpz3EB5LOj8kZt9oVdnZO0BcUA6a4l-KmbHe6a6Q0UASNmVkEgslnNRVHAiVIYVDj5MrCT2X4ftIChn_PEUy24Aber4uEdR66WzjVNLwViGzJ2C039vC9tBvzgG21oUs1tfT5MuJphsGNcpClCJ5d-kjTa4ChjsMef78r8wPy5wsThxDSM_sDvaypoBTzB22uGgscjId_AfVdWu8cIkh1rZIU',
    badge: 'FAST DELIVERY',
    badgeType: 'fast'
  },
  {
    id: 'pom',
    name: 'Pomegranate',
    category: 'Fruit Trees',
    description: 'Sweet desert rubies. Premium grafting for maximum yield.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKAnzSK9eRvpFnlBL2WXp2lFTZzdd3nohs7lwJZisWKAqijjmcqUza60E5T8sFL0KdYhtZxcomJPPDlwKmd5QEP8yrH8UdOxfc2L5sVYYZlEHWWoYSlfad2Bfgs9_8bRmaDoEIQoavxqWgU9IXcuq7j-vROJ5gAZEKJJ08yL7wyR88i6PBM8rPfTbzQHxhikntGobrVsq9bupuwXeHSlcRjbvbIMjYdC9c71bS77hYrFmTUmNPDE3QQMpajiFMwrZWZEYbJQ9psjo',
  },
  {
    id: 'broc',
    name: 'Organic Broccoli',
    category: 'Vegetables',
    description: 'Kitchen garden starters. 100% organic soil-grown saplings.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9zmCewHHUV9Aagv7ODc2ydK7PnBc2RB5L0BKt90isJIYjkFbyiXmp6fGqjpMWs2vwWc4dWtjVB-KTwl-3FfyD30mrrMMc-q0b4DvbvKtu6Qz0K0illcXKvMEOGfOnt0LtRYiu7lVbQmdEYbu6kxft6FuglcpNQIOp76YVlsaL0uAXsDgm_cc4ulfMV8TmZlOetwEp5PzAwsTP4Wn6MUFvuW9MTaSHPYEf-IOZZPQ3Wy5jS_3zUTnev6-EJCcc5ISDZzLiuFngMkA',
  },
  {
    id: 'cuc',
    name: 'Desert Cucumber',
    category: 'Vegetables',
    description: 'Crisp, refreshing, and heat-resistant greenhouse varieties.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDb29w5UxX89-woHE6tfvAq-l9trPTp2p0zkvCRNYPvURaKw9-8wGx2ovwLnKwE00qYC2XU7pwfPPPu12RuDDEegwgI-KJd5rM1rj0J6lrtBL0dFXU31kZZ-gB2-Z7uOIk4Kwfw2Kd6HFztfcHYMIuqKc-Oi4rTTDrY6gjYOQW6FMws6iiCLnj-teIPMJz3W-LALc9cP3frdc0HkBePfrLPso4wGiMcph_00wsTuqGRc35eiCPbfHiQ0w98GSwRWDCflFZi_Ub64-4',
    badge: 'BEST SELLER',
    badgeType: 'best'
  }
];

export const ANIMAL_PRODUCTS: Product[] = [
  {
    id: 'lop',
    name: 'Holland Lop',
    category: 'Premium Rabbit Breed',
    price: 'KWD 45.000',
    description: 'Excellent temperament and distinct lop ears. Perfectly socialized for domestic settings.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxy2Zd0602JZnhHgHQbpcOkqcsA3w67MUN73PE03H83YR0hg0diFg5P5voztFBYpX5gSWotxvke9ovZBK7tBDRu0u7l68O-XgXX9BJKuIuyCSahx55H95kdeYO_jMZzvRkDm6vlX_DjK6nXmxbbOJR4BMgts1ecZjvyom5C_V8iP9g7qzVkWz0d8Z339JkBao5Frh1T4FAmwFVxRwexbSx2li0uK4221JmEMtZEVGL7vOTSaiypFvTm6BJOSOfVvLdO4oFfKlz_Q4',
    badge: 'New Arrival',
    badgeType: 'premium'
  },
  {
    id: 'sheep',
    name: 'Awassi Sheep',
    category: 'Elite Livestock',
    price: 'KWD 120.000',
    description: 'Robust health and superior wool quality. Raised on organic farm-grown fodder.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWNTeMHknt0gJlqLDyuDI8L-DgqqKEeLbBHFiowYS2IMTDXlyY9KGFu8Z4aDv29ngxjm_v_bqsFNzrr9TrNzEXjZwURMwB_SGGVQpbueTlIaIbd4cTYkRE4AbHaGzJgMQ0ZFWIhGf71fUVsEzqR67IIa4oUUD6NcIS2QmLQNj6sSIQpA-LsElUuyYuIVUgcz1ak0YuJ6rquipfT0FvHKSYkLEEMrQB7Oem5j5TllGU2nELo1x6zxGpc04JdJxPQuyw0X7BcOijspw',
    badge: 'Local Breed',
    badgeType: 'best'
  },
  {
    id: 'duck',
    name: 'Pekin Ducks',
    category: 'Poultry Specimens',
    price: 'KWD 15.000',
    description: 'Elegant appearance and healthy constitution. Ideal for estate ponds.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgnxQKhj6_FUQfZW2Ov2IANBnNaQDe9cmYZj2qnnZNzE8cG-NSBLsfIvZh4V-0DFY4WluxxYj39vBmciIIaVDlajxqAcZ3mGoots7GHaVgpLK9gzET-leuPflEy5a9hRpd-orReWoHbwdAr8y_AcQvLqtJ5nCCc9Mwnl7XIpZ7xvR8W9XXqbgRtYKE5gEFH25FYYDDk5RaX-VO-4B3UMvjAV6D_wlTMSxUg88UwIQbPUxbFINz6deBKP5HLJ9bL42c2Z6ruEDdbfQ',
  },
  {
    id: 'dwarf',
    name: 'Netherland Dwarf',
    category: 'Pet Class Selection',
    price: 'KWD 35.000',
    description: 'One of the smallest rabbit breeds globally. Energetic personality.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAADRuTzQSGyxGoVswbhiqcWNaLI24dfnjOb7ku8NEZo_anF23bPtbC0vw3r1acjwVX4U6g5fynGY_pORosBMsolA8u6TqhjGXH8lIie72dKRWt2lFN9-hx-NYtPVHaHfJ_58gRqhyk0lpvYuu4l4GwTxp02aQFc2mjK07PNoxTfaJ0udgm-80ZpN8aS0vqX4T0cUbu51VFI5-ADgG8rV0ho694YS7Oh_4gpk0QWj7DyVitze4I7tEB__V6d21Ut2BHV0yEn5Fm4iA',
  },
  {
    id: 'goat',
    name: 'Boer Goat',
    category: 'Livestock Collection',
    price: 'KWD 85.000',
    description: 'High-growth pedigree specimens. Exceptional hardiness in local climates.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBScwqoTlrs75LQ_h170gtm7werG2arCi76IpFDtBeg6OCEeYKKOpaPNDOb03TkjcKsLnzwxEeTMK0FpTBI5DURUDvwBBP1UbIMqV-KEekUQDrSn0W34LAz-rBlCC0QsMmjlQWI5JhoPDCVzYotNuwNqmOEahwhCQo88-VxW6BB8tjgk7y1EVjp64AKqpaOT-Q6V5_G6lhgJCZocOcBaC5k13TWseLhTiifzvQeDKcJ4bMEd8C_6OK_brAZBQGcdBVGdh0DQlaSwTM',
  }
];

export const ACCESSORY_PRODUCTS: Product[] = [
  {
    id: 'pot',
    name: 'Artisan Terracotta Set',
    category: 'Pots',
    price: '24.500 KWD',
    description: 'Premium clay, breathable finish',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDP0INSQzWuQbT4Yk-uoA2frga3D45ptbIZo_Gty4p_BgRcmjTlrfLD_uOAP0EWu7gT0ZSzJm9BffDQvquTySz3W8nf8Sr9ZipwFdWsh-218ndYQ3NkOYPrJXs152Z6JOJRIMQyCiT82WWeF9hEGu9VfD_4kjMoyjvSIywvcbYJol0nW_cQmEnayc_Gr2pcf_NJCVtLPx-Z0wi0mer4niRg4Jt_1UHkD2u7KStjP4smVtzzuPR3XLCneNI8ujj9LBeXDq_NFKZZ2jg',
    badge: 'Handmade',
    badgeType: 'premium'
  },
  {
    id: 'fert',
    name: 'Organic Bloom Elixir',
    category: 'Feed',
    price: '8.750 KWD',
    description: 'High-potency organic nutrients',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk7t8HF2ZrXi51OFdZ1h50ljDkzsCniaGKbTjajEPe9Y4uzZjOV7-QWI_v_mUoBrNyvhlwM8nZ4OKc9ZDx4rom8UnjggYKM195Ce6HgvOzfp0qiZ1HJSM1ks7g9I8NT-5u50n5qA-RuTsaxDXHRlkty9_syo65PPea-IfSYWH1sRGBvXKyz7y8lFCKdZ9vKU95puGnT4UTHK6W0HSV8jZnMOvlfsI33bcx2CbUlNSKALYXg1P_GkfTprBvLM8XUjEtoeKE3kaHLiM',
  },
  {
    id: 'shear',
    name: 'Heritage Pruning Shears',
    category: 'Tools',
    price: '15.000 KWD',
    description: 'Forged steel with oak handles',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKWznXEZCAqkiaSsS7El_ps767ztgq67AaiIS501dXCkE7G34DbtfbmY9E9ZW6fLRJXbSXdhj03gOfPGgUI24oZi7mygBjg-TM3KZH7G-DBmLwA2sn8r5earAwaKOaRH8pQ0Q0MMW_BirjWxBbCQWmQjXvgJPBNq-wyg6bNFkfy_wjOhXNpp6GRvQSrLOTiKBQ0gTtKvdQ1uThJc7rticlHYYMwiEjsTh4iBAZJ0-WguyBYJIKggKcg-Y2Kmrtoo8ejmo3KyWnTBI',
  },
  {
    id: 'groom',
    name: 'Elite Grooming Kit',
    category: 'Tools',
    price: '32.000 KWD',
    description: 'Natural fiber brushes for livestock',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrn6cLhndpDBxyvXFLRV921Kao628IcD4EnxM9UiDvw3Q6fbPOe7qQxju2JptAvbCGg8klJMr-C51_96du8xTxRU-e8OPydo7Xo4Qoc1voD5xscxCZUNKv0ZHir2Bdtt-lsXgU-ER7W2a1XtQu9gfLNITQQlPX3vC7v-gg__Stf0Vx7QEM693uzNXzXbr0vmF8nqsoTx_JkSZfoQkiwpf2HUb6VwkWIMSqT6ugxowvEWzTV9Tay6eKPB1CymVL20FjjPEOgb-zxRE',
    badge: 'Premium',
    badgeType: 'premium'
  },
  {
    id: 'grain',
    name: 'Signature Grain Mix',
    category: 'Feed',
    price: '12.250 KWD',
    description: '20kg Fortified nutrient blend',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmaHRJ7ECNvhxLSYBsl_xqVTu_CxTv8wd_RrpZ5l4neevYFgACFp33Kjm_cKftYu5_-9KvrIun5JyYWhMjRrhY_CT7GzKYHhaZysfCBuaEE9nGauorvvLgWgUqooTqlWWIHfpg4p7pG3HevVKwJ4tevLw6zOwizFvfvLw3m6a3rymZCkbnjA8mMajKCIjDH0Y_G-Df4TqTGq2mbzudnoW1suU2Q0xV_4zKl7K2dEuVOCzfqfr555YTOFmihemezaVJPn-6Sl9HhY4',
  },
  {
    id: 'can',
    name: 'Copper Watering Vessel',
    category: 'Tools',
    price: '45.000 KWD',
    description: 'Hand-polished architectural design',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnO9BP-NjEveofIphui4JntgrLABAuoJM2YL_cPqZYGGMfNqWpsbnPbEXleXiEQUWcnroge5cBZSpY7BVlxlJENstHlwvF0aeZpsz82xDwI9pkA8IXLNzjgwruIkVD2okOlII4WbxtiPCrBW8a3xfGmwU8zllEuHieB-ORNOJY9xTg6BEbVu137goZ30wEAx7NEqzd8MaFAbb-7EAa-wGzTJga4pcbftZvRarnShErIIySlgYy0KzCE86E04kZ2_YgEuJEWdH8qQM',
  }
];
