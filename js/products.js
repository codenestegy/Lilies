// Edit your shop details here
const CONFIG={whatsapp:'201000000000',phone:'+20 100 000 0000',instagram:'https://instagram.com/',facebook:'https://facebook.com/',
address:'Your store address',hours:'Daily, 10 AM to 10 PM',map:'https://maps.google.com/',delivery:80};
// [id, name, description, starting price in EGP]
const COLLECTIONS=[['roses','Roses','Classic, velvety, sincere.',650],['tulips','Tulips','Clean lines and spring light.',700],
['peonies','Peonies','Full, soft and generous.',1200],['lilies','Lilies','Graceful and fragrant.',750],
['mixed','Mixed Flowers','The florist’s pick of the day.',550],['luxury','Luxury Bouquets','Grand arrangements.',2200],
['birthday','Birthday Flowers','Bright and joyful.',600],['anniversary','Anniversary Flowers','For another year together.',1100]];
const PRODUCTS=COLLECTIONS.flatMap(([c,n,,p])=>[['Petite',1],['Signature',1.5],['Grand',2.2]].map(([s,m])=>({id:c+s,col:c,name:`${s} ${n}`,price:Math.round(p*m/10)*10})));
CONFIG.instapay='yourname@instapay';CONFIG.vodafone='010XXXXXXXX';
CONFIG.fees={'Standard Delivery':CONFIG.delivery,'Express Delivery':150,'Scheduled Delivery':100};
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return{}}};
PRODUCTS.forEach((p,i)=>{p.best=i%5==1;p.fresh=i%7==3});
const DESIGNS=load('designs');PRODUCTS.push(...Object.values(DESIGNS));
const GALLERY={roses:2,tulips:2,peonies:2,lilies:6};
// Ready bouquets: [photo number, collection, name, price in EGP]
PRODUCTS.unshift(...[[5,'birthday','Pink Lily Bouquet',1400],[6,'mixed','Sunflower & Daisy Bouquet',850],[7,'tulips','Tulip & Kraft Bouquet',750],[8,'mixed','Blush Garden Bouquet',1300],[9,'anniversary','Red & White Bouquet',1500],[10,'luxury','Calla & Burgundy Rose Bouquet',2400],[11,'mixed','Sunflower & White Lily Bouquet',1200]].map(([i,col,name,price])=>({id:'b'+i,col,name,price,img:'bouquet-'+i,best:i===8||i===10,fresh:i===11})));
COLLECTIONS.push(['gifts','Chocolate & Gifts','Chocolate bouquets and gift baskets.',1300]);
PRODUCTS.push(...[["b12", "gifts", "Pink Gift Basket", 2200, "bouquet-12"], ["b13", "anniversary", "Rose Basket", 1600, "bouquet-13"], ["b14", "birthday", "Teddy Winter Bouquet", 1400, "bouquet-14"], ["b15", "anniversary", "Red & Pink Rose Bouquet", 1500, "bouquet-15"], ["b16", "birthday", "Birthday Basket & Balloons", 3200, "bouquet-16"], ["b17", "roses", "Red Spray Roses", 1100, "bouquet-17"], ["b18", "gifts", "Roses, Teddy & Balloons", 2800, "bouquet-18"], ["b19", "gifts", "Chocolate & Kitty Bouquet", 1300, "bouquet-19"], ["b20", "gifts", "Kinder & Roses Bouquet", 1400, "bouquet-20"], ["b21", "mixed", "Rose Garden Bouquet", 1200, "bouquet-21"], ["b22", "luxury", "Blue Lily Bouquet", 1800, "bouquet-22"], ["b23", "mixed", "Autumn Roses", 1300, "bouquet-23"], ["b24", "luxury", "Grand Pink Roses", 2600, "bouquet-24"], ["b25", "luxury", "Lily Hat Box", 2400, "bouquet-25"], ["b26", "luxury", "Paisley Wrap Roses", 2000, "bouquet-26"], ["b27", "birthday", "Teddy Gift Box", 2500, "bouquet-27"], ["b28", "luxury", "Grand Rose Medley", 2800, "bouquet-28"]].map(([id,col,name,price,img])=>({id,col,name,price,img})));
// One product per flower photo, so the shop never repeats a picture
PRODUCTS.push(...[['roses','roses','Velvet Red Roses',950,1],['roses-2','roses','Midnight Roses',1200],['tulips','tulips','Berry Tulips',900],['tulips-2','tulips','Sunset Tulips',750,0,1],['peonies','peonies','Cream & Blush Peonies',1400],['peonies-2','peonies','Pink Peony Cloud',2100,1],['lilies','lilies','Pink Lilies',850,1],['lilies-2','lilies','White Lilies',900],['lilies-3','lilies','Aurora Lilies',1100,0,1],['lilies-4','lilies','Sky Blue Lilies',1000],['lilies-5','lilies','Lavender Lilies',1000],['lilies-6','lilies','Orange Lilies',800]].map(([img,col,name,price,best,fresh])=>({id:'f-'+img,img,col,name,price,best:!!best,fresh:!!fresh})));
