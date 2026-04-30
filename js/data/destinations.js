// js/data/destinations.js
const DESTINATIONS = [
  { id:'goa',      name:'Goa',            country:'India',     flag:'🌴', category:'Beach',   avg_budget:22000, avg_days:5, score:9.4, lat:15.2993, lon:74.1240, emoji:'🏖️',
    highlights:['Baga Beach','Old Goa','Dudhsagar Falls','Anjuna Market','Palolem Beach'],
    weather:[{d:'Sat',i:'☀',t:34,c:'Sunny'},{d:'Sun',i:'⛅',t:31,c:'Partly'},{d:'Mon',i:'☀',t:33,c:'Clear'},{d:'Tue',i:'🌤',t:30,c:'Breezy'},{d:'Wed',i:'⛅',t:29,c:'Clouds'},{d:'Thu',i:'🌦',t:27,c:'Showers'},{d:'Fri',i:'☀',t:32,c:'Clear'}],
    tips:[
      {ico:'⛴',bg:'rgba(77,170,160,.2)',title:'Ferry trick',text:'Book Mandovi River ferry by 8 AM on weekends — fills fast. Free for pedestrians, ₹10 for scooters.'},
      {ico:'🍛',bg:'rgba(201,168,76,.2)',title:'Best fish curry',text:'Ritz Classic, Panaji — lunch only, cash only, locals only. Arrive before noon or miss out.'},
      {ico:'🛵',bg:'rgba(139,125,216,.2)',title:'Get a scooter',text:'₹300/day from any rental near your stay. Best way to explore. Avoid NH-66 between 5–7 PM.'},
      {ico:'📷',bg:'rgba(109,184,212,.2)',title:'Photo spots',text:'Chapora Fort at dusk, Fontainhas Latin Quarter at golden hour, Agonda Beach at dawn.'},
      {ico:'💰',bg:'rgba(224,114,90,.2)',title:'Cash is king',text:'Carry ₹2,000–₹3,000 cash daily. Most beach shacks and local restaurants are cash only.'},
    ],
    emergency:{police:'100 / 0832-2224-488',ambulance:'108',tourist:'1800-209-0155',hospital:'Goa Medical College: 0832-2458-727'}
  },
  { id:'coorg',    name:'Coorg',           country:'India',     flag:'🌿', category:'Hills',    avg_budget:14000, avg_days:3, score:9.1, lat:12.3375, lon:75.8069, emoji:'☕',
    highlights:['Abbey Falls','Raja\'s Seat','Namdroling Monastery','Talacauvery','Coffee Estates'],
    weather:[{d:'Sat',i:'⛅',t:22,c:'Misty'},{d:'Sun',i:'🌤',t:24,c:'Clear'},{d:'Mon',i:'🌦',t:20,c:'Light rain'},{d:'Tue',i:'⛅',t:21,c:'Cloudy'},{d:'Wed',i:'☀',t:25,c:'Sunny'},{d:'Thu',i:'🌤',t:23,c:'Breezy'},{d:'Fri',i:'⛅',t:22,c:'Misty'}],
    tips:[
      {ico:'☕',bg:'rgba(201,168,76,.2)',title:'Estate tours',text:'Book Coorg Coffee Estate tour online — they sell out. Best at 7 AM when mist hangs over the hills.'},
      {ico:'🌿',bg:'rgba(77,170,160,.2)',title:'Best viewpoint',text:'Raja\'s Seat at sunset is stunning but crowded. Mandalpatti viewpoint (Jeep required) is spectacular and quieter.'},
      {ico:'🧥',bg:'rgba(109,184,212,.2)',title:'Pack layers',text:'Evenings drop to 14°C even in summer. Carry a light jacket regardless of when you visit.'},
    ],
    emergency:{police:'100',ambulance:'108',tourist:'1800-425-1425',hospital:'Kodagu District Hospital: 08272-228-333'}
  },
  { id:'rajasthan',name:'Rajasthan',        country:'India',     flag:'🏰', category:'Heritage', avg_budget:38000, avg_days:7, score:8.6, lat:27.0238, lon:74.2179, emoji:'🐪',
    highlights:['Amer Fort','Mehrangarh','Jaisalmer Fort','Pushkar Lake','City Palace Udaipur'],
    weather:[{d:'Sat',i:'☀',t:38,c:'Hot'},{d:'Sun',i:'☀',t:39,c:'Hot'},{d:'Mon',i:'☀',t:37,c:'Sunny'},{d:'Tue',i:'🌤',t:36,c:'Breezy'},{d:'Wed',i:'☀',t:38,c:'Sunny'},{d:'Thu',i:'☀',t:40,c:'Very hot'},{d:'Fri',i:'☀',t:37,c:'Hot'}],
    tips:[
      {ico:'🌅',bg:'rgba(201,168,76,.2)',title:'Visit forts early',text:'Enter Amer Fort before 8 AM to avoid both crowds and heat. Light is best for photography.'},
      {ico:'🐪',bg:'rgba(224,114,90,.2)',title:'Negotiate everything',text:'Auto fares, camel rides, souvenirs — always negotiate. Starting price is typically 3× the fair price.'},
    ],
    emergency:{police:'100',ambulance:'108',tourist:'1800-180-6127',hospital:'SMS Hospital Jaipur: 0141-2518-501'}
  },
  { id:'hampi',    name:'Hampi',           country:'India',     flag:'🗿', category:'Heritage', avg_budget:8000,  avg_days:2, score:9.0, lat:15.3350, lon:76.4600, emoji:'🏛️',
    highlights:['Virupaksha Temple','Vittala Temple','Matanga Hill','Elephant Stables','Coracle rides'],
    weather:[{d:'Sat',i:'☀',t:36,c:'Hot'},{d:'Sun',i:'☀',t:37,c:'Sunny'},{d:'Mon',i:'☀',t:35,c:'Clear'},{d:'Tue',i:'☀',t:36,c:'Hot'},{d:'Wed',i:'🌤',t:34,c:'Breezy'},{d:'Thu',i:'☀',t:35,c:'Sunny'},{d:'Fri',i:'☀',t:36,c:'Hot'}],
    tips:[
      {ico:'🚴',bg:'rgba(77,170,160,.2)',title:'Rent a bicycle',text:'₹100/day. Cross the river by coracle (₹30). The ruins on the north side are less crowded and stunning.'},
      {ico:'🌄',bg:'rgba(201,168,76,.2)',title:'Matanga Hill sunrise',text:'The only place to legally be in Hampi at sunrise. Climb takes 30 min, views are worth every step.'},
    ],
    emergency:{police:'100',ambulance:'108',tourist:'1800-425-1425',hospital:'Hospet District Hospital: 08394-225-555'}
  },
  { id:'manali',   name:'Manali',          country:'India',     flag:'🏔', category:'Mountain', avg_budget:18000, avg_days:4, score:9.2, lat:32.2396, lon:77.1887, emoji:'❄️',
    highlights:['Rohtang Pass','Solang Valley','Old Manali','Hadimba Temple','Beas River'],
    weather:[{d:'Sat',i:'🌨',t:8,c:'Snow'},{d:'Sun',i:'⛅',t:10,c:'Cloudy'},{d:'Mon',i:'☀',t:13,c:'Clear'},{d:'Tue',i:'☀',t:14,c:'Sunny'},{d:'Wed',i:'🌤',t:11,c:'Breezy'},{d:'Thu',i:'⛅',t:9,c:'Cloudy'},{d:'Fri',i:'☀',t:12,c:'Clear'}],
    tips:[
      {ico:'🎫',bg:'rgba(139,125,216,.2)',title:'Rohtang permit',text:'Book Rohtang Pass permit online 2 days in advance (NGT rules). Limited slots, sells out quickly.'},
      {ico:'🧥',bg:'rgba(109,184,212,.2)',title:'Layer up',text:'Even in summer, temperatures drop below 5°C at night. Thermal base layers are essential.'},
    ],
    emergency:{police:'100 / 01902-252-374',ambulance:'108',tourist:'0177-2652-320',hospital:'Civil Hospital Manali: 01902-252-051'}
  },
  { id:'kerala',   name:'Kerala Backwaters',country:'India',     flag:'🛶', category:'Nature',   avg_budget:25000, avg_days:5, score:9.3, lat:9.4980, lon:76.3388, emoji:'🌿',
    highlights:['Alleppey Houseboat','Munnar Tea Gardens','Varkala Cliff','Thekkady Wildlife','Kovalam Beach'],
    weather:[{d:'Sat',i:'🌤',t:30,c:'Humid'},{d:'Sun',i:'⛅',t:29,c:'Cloudy'},{d:'Mon',i:'🌦',t:27,c:'Showers'},{d:'Tue',i:'🌤',t:31,c:'Warm'},{d:'Wed',i:'☀',t:32,c:'Sunny'},{d:'Thu',i:'⛅',t:29,c:'Humid'},{d:'Fri',i:'🌤',t:30,c:'Clear'}],
    tips:[
      {ico:'🛶',bg:'rgba(77,170,160,.2)',title:'Houseboat secret',text:'Book a non-AC houseboat at lower price and open the windows — evening breeze is better than AC anyway.'},
      {ico:'🌿',bg:'rgba(201,168,76,.2)',title:'Best tea estates',text:'Skip tourist-facing Munnar estates. Ask your hotel to connect you with a small family estate for a real tour.'},
    ],
    emergency:{police:'100',ambulance:'108',tourist:'1800-425-4747',hospital:'Medical College Thiruvananthapuram: 0471-2528-386'}
  },
];

const ROUTE_MODES = {
  goa:[
    {id:'flight',icon:'✈',name:'Flight + Taxi',sub:'IndiGo 6E-441 · Dep 06:40 · Arr 08:55',duration:'2h 15m',cost_per:9200,score:94,bars:{Speed:95,Cost:62,Comfort:90,Flexibility:68,Experience:78},rec:true},
    {id:'train',icon:'🚂',name:'Train (Overnight)',sub:'Rajdhani · Dep 18:00 · Sleeper AC 2T',duration:'16h 40m',cost_per:2800,score:76,bars:{Speed:30,Cost:95,Comfort:72,Flexibility:45,Experience:85},rec:false},
    {id:'drive',icon:'🚗',name:'Self-drive',sub:'NH-65 via Pune · 2 scenic stops',duration:'11h drive',cost_per:4500,score:71,bars:{Speed:52,Cost:70,Comfort:78,Flexibility:95,Experience:90},rec:false},
    {id:'bus',icon:'🚌',name:'Sleeper Bus',sub:'VRL / APSRTC · Overnight',duration:'14h',cost_per:1200,score:62,bars:{Speed:35,Cost:98,Comfort:48,Flexibility:30,Experience:55},rec:false},
  ]
};
