// Fictional sample listings. Each photo array uses cover, living, bedroom, kitchen and landscape.
export const stays = [
  ['packwood','Packwood','WA','Hammock House in the pines','Cabins',186,4.98,214,'Lena',4,2,[33,39,21,45,27],
   'A hammock hangs between the firs just outside this cedar cabin. Walk down to the river in the morning, then come back for coffee by the wood stove.','The upstairs bedroom looks into the treetops. A second bedroom on the ground floor opens onto a small porch. Bring boots for the unpaved path from the car.'],
  ['chelan','Lake Chelan','WA','Stillwater boathouse','Lakefront',235,4.94,182,'Maya',4,2,[2,17,20,16,8],
   'Watch the light move across the water from a table by the window. The lake path starts at the end of the garden, a short walk from the deck.','Two bedrooms share a bathroom. There is a covered rack for paddles and wet gear beside the entrance.'],
  ['bend','Bend','OR','Juniper House','Design',312,4.96,103,'Theo',6,3,[4,18,22,24,7],
   'Glass walls bring the garden into this low, modern home. The kitchen opens onto a shaded dining terrace with room for six.','A quiet reading space sits above the living room. There is indoor storage for bikes and skis.'],
  ['port-angeles','Port Angeles','WA','Fern Hollow treehouse','Treehouses',159,4.89,86,'June',2,1,[35,46,21,16,11],
   'A wooden walkway leads to a round hideaway tucked between tall cedars. Listen to birds from the deck or settle in with a book beside the window.','A flight of stairs leads to the entrance. A compact kitchenette has a kettle, small fridge and two burners.'],
  ['hood-river','Hood River','OR','Sunset Ridge cabin','Amazing views',209,4.97,265,'Evan',4,2,[3,39,20,45,30],
   'The best seat in this hillside cabin is on the porch at sunset. Inside, a long dining table doubles as a place to spread out trail maps.','The approach is a gravel lane. Walking trails begin at the bend just below the house.'],
  ['cannon-beach','Cannon Beach','OR','Little red coast cottage','Tiny homes',140,4.85,91,'Kai',2,1,[5,19,21,45,29],
   'This little red cottage sits above a windswept stretch of coast. Take the path across the grass to the beach or watch the clouds from the loft.','A steep ladder reaches the sleeping loft. The small kitchen has a cooktop and space to eat by the window.'],
  ['leavenworth','Leavenworth','WA','Alpine Lake Lodge','Lakefront',278,4.99,338,'Rae',6,3,[1,39,22,16,7],
   'Start the morning by the lake and finish it next to the fire. The lodge has three quiet bedrooms and an open living area facing the water.','There is a heated boot room for winter visits. A short path leads from the deck to the shore.'],
  ['portland','Portland','OR','The courtyard house','Design',248,4.92,147,'Sam',4,2,[23,25,22,24,11],
   'Sliding doors open onto a private courtyard at this timber-clad home. Pick up fresh produce nearby and take your time cooking in the open kitchen.','Both bedrooms face away from the street. The patio table seats four and stays shaded through the afternoon.'],
  ['ashford','Ashford','WA','Cedar Creek retreat','Cabins',174,4.90,117,'Alex',4,2,[34,39,20,45,27],
   'Set back from the road among old cedars, this log cabin has a sheltered porch and a fireplace. A creek runs along the far end of the property.','The kitchen is stocked with pans and a coffee press. The second bedroom has two single beds.'],
  ['sisters','Sisters','OR','Roundwood lookout','Treehouses',152,4.87,76,'Lee',2,1,[10,46,20,16,11],
   'Climb a winding staircase to a one-room retreat in the branches. A wraparound deck gives you a different view from every side.','The shower room is at ground level. Pack lightly as the staircase is narrow.'],
  ['tacoma','Tacoma','WA','Garden gate cottage','Tiny homes',121,4.91,98,'Olive',2,1,[42,44,21,45,27],
   'A white gate opens onto a garden and a small cottage with a bright kitchen. The front steps are a sunny spot for breakfast.','A separate entrance makes coming and going easy. The waterfront is a short drive away.'],
  ['snoqualmie','Snoqualmie','WA','Evergreen hideaway','Amazing views',198,4.95,205,'Nico',2,1,[0,39,20,16,7],
   'Follow the forest track to a quiet timber cabin. A clearing at the top of the path opens onto a view of the surrounding mountains.','The main room has a stove and a table for two. Bring a torch for walks after dark.']
].map(([id,city,abbr,name,category,price,rating,reviews,host,guests,beds,photos,intro,more])=>({
  id,city,state:abbr==='WA'?'Washington':'Oregon',name,category,price,rating:rating.toFixed(2),
  reviews,host,guests,beds,photos,intro,more
}))

export const photo = id => '/stays/'+id+'.jpg'
export const photoAlt = ['Exterior','Living space','Bedroom','Kitchen','Surroundings']
export const categories = ['All stays','Cabins','Lakefront','Treehouses','Tiny homes','Design','Amazing views']
export const sorts = ['Recommended','Price: low to high','Top rated']

export function results({query='',category=categories[0],savedOnly=false,saved=[],sort=sorts[0]}) {
  const q=query.trim().toLowerCase()
  const matches=stays.filter(s=>
    (!savedOnly||saved.includes(s.id)) &&
    (category===categories[0]||category===s.category) &&
    [s.city,s.state,s.name,s.category,s.city+', '+s.state].some(x=>x.toLowerCase().includes(q)))
  if(sort===sorts[1]) matches.sort((a,b)=>a.price-b.price)
  if(sort===sorts[2]) matches.sort((a,b)=>Number(b.rating)-Number(a.rating))
  return matches
}
