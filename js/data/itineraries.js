// js/data/itineraries.js
const ITINERARIES = {
  goa: {
    summary: { days: 5, distance: '1,240 km', cost: '₹28,400', per_person: '₹14,200', score: 94 },
    days: [
      { label: 'Day 1 · Arrive', items: [
        {type:'tr',name:'Flight HYD → Goa',detail:'IndiGo 6E-441 · Dep 06:40 · Arr 08:55 · Terminal 1D. Check in online the night before.',time:'06:40',cost:'₹4,600/p',meta:['✈ 2h 15m','🎒 Cabin bag only']},
        {type:'tr',name:'Taxi to Calangute',detail:'Dabolim Airport → Calangute Beach · 38 km · ~45 min. Book Ola/Uber beforehand (~₹600).',time:'09:20',cost:'₹600',meta:['🚕 45 min','📍 38 km']},
        {type:'si',name:'Calangute Beach',detail:'First beach walk. Rent a sun lounger (₹150/day). Photography — golden light until 11 AM.',time:'11:00',cost:'Free',meta:['📷 Great for photos','🌊 Moderate waves']},
        {type:'fo',name:'Lunch: Infantaria Bakery',detail:'Best baked goods in North Goa. Bebinca, croissants, filter coffee. Loved by locals. Cash preferred.',time:'13:00',cost:'~₹400',meta:['⏱ Expect queue','☕ Get the filter coffee']},
        {type:'si',name:'Fort Aguada sunset',detail:'16th century Portuguese fort, 30 min drive. Spectacular sunset views at 6:30 PM. Entry free.',time:'17:00',cost:'Free',meta:['📸 Sunset at 6:30 PM','🏰 Portuguese fort']},
        {type:'fo',name:'Dinner: Fisherman\'s Wharf',detail:'Riverside ambience. Live music on Fridays. Must order: fish thali + kingfish fry.',time:'20:00',cost:'~₹900',meta:['🎵 Live music','🐟 Fresh catch']},
        {type:'st',name:'Stay: Beachside Villa',detail:'Calangute. Private room with AC. 100m from beach. Check-in from 2 PM.',time:'22:00',cost:'₹1,800/night',meta:['⭐ 4.7 rating','🏖 100m to beach']},
      ]},
      { label: 'Day 2 · Heritage', items: [
        {type:'fo',name:'Breakfast: Ritz Classic',detail:'Panaji. Cash only. Best Goan pão with butter and local chai. Arrive before 9 AM.',time:'08:00',cost:'~₹200',meta:['⚠ Cash only','⏱ Arrive early']},
        {type:'si',name:'Old Goa UNESCO walk',detail:'Basilica of Bom Jesus + Se Cathedral. Guided tour ₹300/person. Allow 3 hours. Wear covered clothing.',time:'09:30',cost:'₹300/p',meta:['🕍 UNESCO World Heritage','👘 Cover shoulders']},
        {type:'ac',name:'Sahakari Spice Farm',detail:'₹400/person including traditional Goan lunch. Elephant bath (optional). Book 1 day in advance.',time:'12:00',cost:'₹400/p',meta:['🌿 2 hour tour','🐘 Elephant interaction']},
        {type:'si',name:'Dona Paula viewpoint',detail:'Dramatic headland where two rivers meet the Arabian Sea. Best visited at dusk.',time:'17:30',cost:'Free',meta:['🌅 Sunset views','📍 10 min from Panaji']},
        {type:'fo',name:'Dinner: Viva Panjim',detail:'Hidden local restaurant in Fontainhas Latin Quarter. Authentic Goan cuisine. Book ahead.',time:'20:00',cost:'~₹700',meta:['🎨 Latin Quarter','🍽 Book ahead']},
      ]},
      { label: 'Day 3 · Adventure', items: [
        {type:'ac',name:'Water sports at Baga',detail:'Parasailing (₹600), jet ski (₹500), banana boat (₹300). Book through hotel. Life jackets mandatory.',time:'09:00',cost:'~₹1,400',meta:['🏄 Multiple activities','🦺 Safety first']},
        {type:'fo',name:'Brunch: Brittos',detail:'Baga Beach institution. Fresh seafood, cold beers, hammock seats. Famous for grilled prawns.',time:'12:30',cost:'~₹800',meta:['🍤 Must try prawns','🏖 Beach seating']},
        {type:'tr',name:'Ferry to South Goa',detail:'Mandovi River ferry — scenic 20 min crossing. Free for pedestrians. Departs every 30 min.',time:'14:30',cost:'Free',meta:['⛴ 20 min crossing','📸 Great river views']},
        {type:'si',name:'Palolem Beach',detail:'Quieter crescent-shaped beach. Kayak hire ₹200/hr. Rent a hammock hut for the evening.',time:'15:30',cost:'₹200 kayak',meta:['🚣 Kayaking','🌴 Less crowded']},
        {type:'fo',name:'Dinner: Magic Italy',detail:'Excellent Italian food in Palolem. Seafood pasta, thin-crust pizza. Vegetarian friendly.',time:'20:00',cost:'~₹700',meta:['🍝 Italian fusion','🌿 Vegetarian options']},
      ]},
      { label: 'Day 4 · Wild Goa', items: [
        {type:'ac',name:'Dudhsagar Waterfall trek',detail:'4-tier, 60m waterfall. Jeep safari from Kulem ₹400/person (mandatory). 3 km forest trek. Start early.',time:'07:00',cost:'₹400/p',meta:['🌊 60m waterfall','🚙 Jeep mandatory']},
        {type:'si',name:'Bhagwan Mahavir Sanctuary',detail:'On the return route. Wildlife corridor — spot deer, Indian bison, rare birds. Best at dawn.',time:'13:30',cost:'₹50 entry',meta:['🦌 Wildlife spotting','🐦 Bird watching']},
        {type:'fo',name:'Lunch: Cafe Inn Colva',detail:'Back in South Goa. Authentic Goan fish curry rice. A locals-only secret. Cash only.',time:'15:30',cost:'~₹350',meta:['⚠ Cash only','🐟 Local favourite']},
        {type:'si',name:'Sunset at Colva Beach',detail:'Long, uncrowded beach. Horse riding (₹200). Gentle waves, golden hour until 6:45 PM.',time:'17:00',cost:'Free',meta:['🐎 Horse riding','📸 Uncrowded']},
        {type:'fo',name:'Dinner: Beach Shack',detail:'Self-arranged at any beachside shack. Fresh catch grilled on charcoal. Negotiate price upfront.',time:'19:30',cost:'~₹600',meta:['🔥 Charcoal grilled','🌊 Beachfront']},
      ]},
      { label: 'Day 5 · Farewell', items: [
        {type:'ac',name:'Anjuna Flea Market',detail:'Every Wednesday. Crafts, textiles, silver jewellery. Bargain hard — cash preferred. 9 AM – 6 PM.',time:'10:00',cost:'Free entry',meta:['🛍 Handicrafts','💰 Bargain hard']},
        {type:'fo',name:'Lunch: Curlies Beach Shack',detail:'Classic shack on Anjuna Beach. Fresh catch, cold beer, hammock seats.',time:'13:00',cost:'~₹800',meta:['🏖 Hammock seating','🍺 Cold beers']},
        {type:'si',name:'Chapora Fort viewpoint',detail:'Dil Chahta Hai location. Sweeping views of Vagator and the river. Iconic sunset spot.',time:'16:00',cost:'Free',meta:['🎬 Bollywood famous','🌅 Best at sunset']},
        {type:'fo',name:'Farewell dinner: Thalassa',detail:'Greek-Goan fusion. Clifftop views. Reserve 3 days ahead. The best meal of your trip.',time:'19:30',cost:'~₹1,800',meta:['📞 Reserve ahead','🌊 Clifftop views']},
        {type:'tr',name:'Return to Hyderabad',detail:'SpiceJet SG-174 · Dep 08:00 next day. Check out by 6 AM. Pre-book taxi.',time:'next day',cost:'₹4,200/p',meta:['✈ Early flight','🚕 Book taxi night before']},
      ]},
    ]
  },
  coorg: {
    summary: { days: 3, distance: '820 km', cost: '₹14,200', per_person: '₹7,100', score: 91 },
    days: [
      { label: 'Day 1 · Arrive', items: [
        {type:'tr',name:'Drive HYD → Coorg',detail:'Approx 560 km. Start by 5 AM. NH-44 to Bengaluru, then SH-88. Beautiful scenery after Mysore.',time:'05:00',cost:'~₹3,000 fuel',meta:['🚗 11 hr drive','⛽ Fuel up in Mysore']},
        {type:'si',name:'Abbey Falls',detail:'15m waterfall surrounded by coffee estates. 8 km from Madikeri. Entry ₹30. Best in evenings.',time:'17:00',cost:'₹30',meta:['🌊 Scenic waterfall','📍 8 km from Madikeri']},
        {type:'fo',name:'Dinner: Hotel Coorg International',detail:'Classic Coorg pork curry, akki roti, bamboo shoot curry. Best introduction to local cuisine.',time:'20:00',cost:'~₹500',meta:['🥩 Coorg pork curry','🌿 Local specialties']},
      ]},
      { label: 'Day 2 · Coffee & Peaks', items: [
        {type:'ac',name:'Coffee estate tour',detail:'Book through your stay. 7 AM start — misty trails through arabica estates. Includes picking and processing demo.',time:'07:00',cost:'₹300/p',meta:['☕ Full tour','🌿 Pick your own beans']},
        {type:'si',name:'Raja\'s Seat',detail:'Garden viewpoint used by Coorg kings. Sunrise views over the Deccan plateau. Arrive by 6 AM.',time:'09:30',cost:'₹10',meta:['🌅 Sunrise spot','👑 Historical site']},
        {type:'si',name:'Namdroling Monastery',detail:'Golden Temple — stunning Tibetan Buddhist monastery with 20m golden statues. Deeply peaceful.',time:'12:00',cost:'Free',meta:['🛕 Golden Temple','🕊 Very peaceful']},
        {type:'fo',name:'Lunch: Raintree',detail:'Overlooks the valley. Coorg traditional thali with kodava curry, pandi curry, and rice puttu.',time:'14:00',cost:'~₹600',meta:['🌿 Valley views','🍛 Traditional thali']},
        {type:'si',name:'Mandalpatti viewpoint',detail:'Requires jeep (₹800 shared). Clouds-below-you viewpoint. Absolutely surreal at 4 PM.',time:'15:30',cost:'₹800 jeep',meta:['🏔 Cloud viewpoint','🚙 Jeep required']},
      ]},
      { label: 'Day 3 · Depart', items: [
        {type:'si',name:'Talacauvery',detail:'Origin of the Cauvery River. Sacred spot. 48 km from Madikeri. Best in morning light.',time:'07:30',cost:'Free',meta:['💧 River source','🌄 Morning mist']},
        {type:'fo',name:'Brunch & check-out',detail:'Enjoy one final Coorg breakfast — rice cakes with coconut chutney before the drive back.',time:'10:00',cost:'~₹300',meta:['🥥 Coconut chutney','🍚 Rice cakes']},
        {type:'tr',name:'Drive back to Hyderabad',detail:'Same route. Consider a 1-hr detour through Mysore Palace if you haven\'t visited.',time:'12:00',cost:'~₹3,000 fuel',meta:['🚗 Return journey','🏰 Mysore detour possible']},
      ]},
    ]
  },
  default: {
    summary: { days: 4, distance: '900 km', cost: '₹18,000', per_person: '₹9,000', score: 88 },
    days: [
      { label: 'Day 1', items: [
        {type:'tr',name:'Depart from origin',detail:'Book transport in advance. Arrive at destination and check in.',time:'Morning',cost:'Varies',meta:['📍 Check your route']},
        {type:'si',name:'Explore local area',detail:'Walk around, get oriented, discover your neighbourhood.',time:'Afternoon',cost:'Free',meta:['🚶 On foot','📸 Photography']},
        {type:'fo',name:'Local dinner',detail:'Ask your host for the best local restaurant. Avoid tourist traps.',time:'Evening',cost:'~₹500',meta:['🍽 Authentic local food']},
      ]},
      { label: 'Day 2', items: [
        {type:'si',name:'Main attractions',detail:'Visit the top-rated sights in the morning when crowds are lighter.',time:'08:00',cost:'Varies',meta:['⭐ Top-rated spots']},
        {type:'fo',name:'Local lunch',detail:'Try the regional speciality — every destination has one signature dish.',time:'13:00',cost:'~₹400',meta:['🌶 Regional cuisine']},
        {type:'ac',name:'Evening activity',detail:'Sunset viewpoint or cultural show — check local listings.',time:'17:00',cost:'Varies',meta:['🌅 Golden hour']},
      ]},
    ]
  }
};

const PACKING_LISTS = {
  beach:  {
    'Clothing': [{l:'Swimwear (2 pairs)',p:'🔴'},{l:'Lightweight shirts (3)',p:'🔴'},{l:'Shorts (2)',p:'🔴'},{l:'Light evening outfit',p:'🟡'},{l:'Flip flops',p:'🔴'},{l:'Sneakers',p:'🟡'},{l:'Sun hat / cap',p:'🔴'},{l:'Light jacket (evenings)',p:'🟡'}],
    'Beach Essentials': [{l:'Sunscreen SPF 50+',p:'🔴'},{l:'After-sun lotion',p:'🟡'},{l:'Insect repellent',p:'🔴'},{l:'Polarised sunglasses',p:'🔴'},{l:'Waterproof bag',p:'🟡'},{l:'Beach towel',p:'🔴'}],
    'Tech & Gadgets': [{l:'Waterproof phone case',p:'🔴'},{l:'Power bank 20,000mAh',p:'🔴'},{l:'Camera + memory cards',p:'🟡'},{l:'Universal adapter',p:'🟡'},{l:'Earphones',p:'🟢'}],
    'Documents & Finance': [{l:'Aadhaar / Passport',p:'🔴'},{l:'Flight e-tickets',p:'🔴'},{l:'Hotel confirmation',p:'🔴'},{l:'Travel insurance',p:'🔴'},{l:'Cash ₹5,000',p:'🔴'},{l:'2 debit/credit cards',p:'🔴'}],
    'Health & Hygiene': [{l:'Basic first aid kit',p:'🔴'},{l:'Prescribed medicines',p:'🔴'},{l:'ORS sachets',p:'🟡'},{l:'Hand sanitizer',p:'🟡'},{l:'Face masks',p:'🟢'}],
  },
  hills: {
    'Clothing': [{l:'Thermal base layers',p:'🔴'},{l:'Fleece jacket',p:'🔴'},{l:'Waterproof shell',p:'🔴'},{l:'Hiking trousers',p:'🔴'},{l:'Woolen socks (3 pairs)',p:'🔴'},{l:'Gloves',p:'🟡'},{l:'Woolen cap',p:'🔴'},{l:'Hiking boots',p:'🔴'}],
    'Trekking': [{l:'Day backpack 20L',p:'🔴'},{l:'Trekking poles',p:'🟡'},{l:'Headlamp + batteries',p:'🔴'},{l:'Trail snacks / energy bars',p:'🔴'},{l:'Reusable water bottle',p:'🔴'}],
    'Tech & Gadgets': [{l:'Power bank',p:'🔴'},{l:'Camera',p:'🟡'},{l:'Offline maps downloaded',p:'🔴'},{l:'Emergency whistle',p:'🟡'}],
    'Documents & Finance': [{l:'ID proof',p:'🔴'},{l:'Booking confirmations',p:'🔴'},{l:'Travel insurance',p:'🔴'},{l:'Emergency cash',p:'🔴'}],
    'Health': [{l:'Altitude sickness pills',p:'🟡'},{l:'Blister pads',p:'🔴'},{l:'Pain relievers',p:'🔴'},{l:'Sunscreen',p:'🔴'}],
  }
};
