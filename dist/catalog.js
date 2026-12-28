const store = {phone:'919787320707', instagram:'https://www.instagram.com/zenso_ofcl/',address:'252, Krishnapuram, Karumathampatti Main Road, opposite Sai Medical, Somanur, Coimbatore 641668'};
const categories = [
 ['shirts','Shirts','a0'],['tees','T-Shirts','a1'],['jackets','Jackets','a2'],['hoodies','Hoodies','c7'],['jeans','Jeans','b5'],['bottoms','Trousers','g1'],['tracks','Track Pants','a4'],['shorts','Shorts','g6']
];
const sizes={regular:'M L XL',wide:'M L XL XXL',small:'S M L',waist:'28 30 32 34 36'};
const products=[
 ['a2','jackets','Motorsport Zip Jacket','Racing red','wide','A stand collar and slim piping frame a bold, track-inspired silhouette.','racing'],
 ['a0','shirts','Buffalo Check Flannel','Black & ivory','regular','Strong checks and a soft, brushed finish. Layer yours over a plain white tee.','checks'],
 ['a1','tees','Acid Wash Puff Print Tee','Washed charcoal','regular','A roomy 220 GSM tee with a mottled wash and raised chest graphic.','wash'],
 ['b5','jeans','Relaxed Blue Jeans','Mid blue','waist','An easy leg with a little break at the shoe. Wear with a loose tee or an open shirt.','denim'],
 ['a3','hoodies','Acid Wash Hoodie','Graphite','regular','Washed charcoal tones with a roomy hood and a front pouch pocket.','wash'],
 ['d0','tees','Circuit Graphic Tee','Black','wide','An oversized race-day tee with a vintage open-wheel graphic.','racing'],
 ['c0','shirts','Fine Stripe Shirt','Sky blue','regular','Fine stripes with a crisp collar. Roll the sleeves or tuck into pleated trousers.','stripes'],
 ['a4','tracks','Three Stripe Baggy Tracks','Black','regular','A relaxed track pant with contrast stripes running the length of the leg.','tracks'],
 ['d2','shirts','Hem Embroidery Boxy Shirt','Ivory','regular','Delicate embroidery along the hem adds detail to an easy, boxy cut.','embroidery'],
 ['d3','jackets','Lightweight Windcheater','Graphite','wide','A lightweight zip layer for breezy days and late rides.','racing'],
 ['a6','tees','Full Sleeve Acid Wash Tee','Washed wine','small','A boxy long-sleeve cut with a distinctive washed finish.','wash'],
 ['d4','jeans','Light Wash Baggy Jeans','Ice blue','waist','Loose through the thigh with a wide hem that falls over the shoe.','denim'],
 ['c7','hoodies','Classic Pullover Hoodie','Dove grey','regular','A pared-back 280 GSM layer with a soft hood and a comfortable fit.','essentials'],
 ['a7','tees','Wave Back Print Tee','Ink black','regular','A full back print with graphic waves and a sun motif.','graphic'],
 ['d1','shirts','Fine Wale Corduroy Shirt','Tobacco','regular','Narrow ribs give the surface a subtle texture. Wear open as a light overshirt.','essentials'],
 ['b6','bottoms','Relaxed Cargo Pants','Charcoal','waist','Utility pockets and a loose leg with room to move.','essentials'],
 ['b0','shirts','Relaxed Linen Shirt','Olive','regular','A light, textured shirt in a muted green with an open neckline.','essentials'],
 ['b2','tees','Oversized Crew Tee','Black','regular','A dropped shoulder and wide sleeves give this plain tee its shape.','essentials'],
 ['b3','jackets','Indigo Denim Jacket','Dark indigo','wide','A structured denim layer with contrast seams and chest pockets.','denim'],
 ['d6','tracks','Acid Wash Track Pants','Ash grey','regular','A drawstring waist and washed fabric for a relaxed everyday fit.','wash'],
 ['d7','shirts','Micro Check Shirt','Rust','regular','A fine grid of checks in warm tones. Wear with dark denim.','checks'],
 ['c1','tees','Classic Collar Polo','Burgundy','regular','A button placket and a neat collar in a deep wine tone.','polo'],
 ['b4','bottoms','Pleated Cotton Trousers','Stone','waist','Front pleats give these trousers an easy drape through the leg.','essentials'],
 ['a5','shorts','Relaxed Shorts','Navy','regular','An easy, above-the-knee pair for warmer days.','essentials'],
 ['d5','bottoms','Bootcut Trousers','Black','waist','A tailored line with a slight flare at the hem.','essentials'],
 ['c4','shirts','Camp Collar Stripe Shirt','Chocolate','regular','Bold vertical stripes on an open collar, short sleeve shirt.','stripes'],
 ['c2','tees','Botanical Boxy Tee','Ecru','regular','A soft neutral tee with a small botanical print on the chest.','graphic'],
 ['b7','bottoms','Classic Formal Trousers','Coffee','waist','Rich brown trousers with a pressed front and clean waistband.','essentials'],
 ["e0","shirts","Tiger Embroidery Boxy Shirt","Olive","regular","A small embroidered tiger sits above the heart on this short-sleeved boxy shirt.","embroidery"],
 ["e1","shirts","Crushed Hem Embroidery Shirt","Merlot","regular","Fine leaves follow the hem of a textured long-sleeve shirt. Wear it untucked to show the stitching.","embroidery"],
 ["e2","shirts","Tulip Stripe Shirt","Sky & white","regular","A single yellow bloom breaks up the blue pinstripes. Pair with light trousers.","stripes"],
 ["e3","shirts","Stone Wash Denim Shirt","Faded blue","regular","Twin flap pockets and a faded blue wash give this overshirt its workwear feel.","denim"],
 ["e4","shirts","Peony Print Viscose Shirt","Cocoa","regular","Ivory flowers open across the hem of a flowing camp collar shirt.","print"],
 ["e5","shirts","Crane Back Print Shirt","Black","regular","A white crane spreads its wings across the back of this short-sleeved shirt.","print"],
 ["e6","shirts","Windowpane Oxford Shirt","White & navy","wide","A wide navy check on a light ground. Wear it with barrel trousers and rolled sleeves.","checks"],
 ["e7","shirts","Solid Slim Fit Shirt","Dusty rose","regular","A neat pointed collar and close cut through the waist pair well with pleated trousers.","solid"],
 ["f0","tees","Red Moon Anime Tee","Washed black","regular","A sea serpent and a red moon fill the front of this loose graphic tee.","graphic"],
 ["f1","tees","Studded Oversized Tee","Crimson","regular","Small silver studs catch the light against a deep red crew neck.","studded"],
 ["f2","tees","Popcorn Snap Polo","Cream","regular","Raised knit texture meets a short button placket and a soft polo collar.","polo"],
 ["f3","tees","Spider Graphic Tee","Black & red","regular","An angular red spider forms the centrepiece of this black tee.","graphic"],
 ["f4","tees","Boxy Acid Wash Tee","Jade green","small","A deep green wash with a roomy body and full sleeves gathered at the wrist.","wash"],
 ["f5","tees","Popcorn Crew Tee","Sand","regular","A raised popcorn texture adds depth to a relaxed short-sleeve crew neck.","textured"],
 ["f6","tees","Full Sleeve Popcorn Tee","Pine green","regular","A textured long-sleeve tee in a dark green shade. Try it over light jeans.","textured"],
 ["f7","hoodies","Race Flag Hoodie","Mint","regular","A small chequered flag motif on a pastel pullover with a roomy hood.","racing"],
 ["g0","bottoms","Mom Fit Cotton Pants","Biscuit","waist","A high rise and relaxed hip taper to a cropped ankle. Wear with a boxy shirt.","tapered"],
 ["g1","bottoms","Barrel Leg Trousers","Espresso","waist","Curved seams give the leg extra volume before narrowing at the hem.","barrel"],
 ["g2","bottoms","Baggy Pleated Pants","Olive","waist","Loose pleats open into a wide leg with a long break over your sneakers.","baggy"],
 ["g3","bottoms","Semi-Formal Trousers","Midnight navy","waist","Pressed creases and a neat hem frame a pair of loafers.","formal"],
 ["g4","tracks","Lycra Training Tracks","Black","regular","Light piping runs down the side of these tapered stretch track pants.","training"],
 ["g5","tracks","Baggy Acid Wash Tracks","Washed blue","regular","Faded colour and a wide leg with an adjustable drawstring waist.","wash"],
 ["g6","shorts","Utility Cargo Shorts","Khaki","waist","Roomy side pockets and a knee-length cut. Pair with a black crew tee.","cargo"],
 ["g7","jeans","Baggy Washed Jeans","Faded black","waist","Wide legs and faded black denim with room through the seat and thigh.","denim"],
 ["h0","shirts","Contrast Collar Shirt","Burgundy & ivory","regular","An ivory collar and pale buttons stand out against burgundy. Try it with navy trousers.","solid"],
 ["h1","shirts","Meadow Embroidery Shirt","Blush","regular","A colourful chest bouquet on a soft pink boxy shirt with short sleeves.","embroidery"],
 ["h2","shirts","Eagle Print Flannel","Rust check","regular","A sweeping eagle illustration spans the back of this checked flannel overshirt.","checks"],
 ["h3","shirts","Star Micro Check Shirt","Stone grey","regular","Three stars sit over a fine grid of checks on a relaxed long-sleeve shirt.","checks"],
 ["h4","shirts","Coastal Print Cotton Shirt","Ivory & crimson","regular","A palm-lined coast in red with a patterned border at the hem.","print"],
 ["h5","jackets","Colour Block Windcheater","Red & black","wide","A dark chest band cuts across this red zip-up jacket with a high collar.","wind"],
 ["h6","tees","Drift Back Print Tee","Washed charcoal","regular","A red sports car against a sunset on the back of a stone-washed tee.","racing"],
 ["h7","shirts","Botanical Embroidery Shirt","Cream","regular","Gold-toned stitching traces a tall botanical sprig down one side of the chest.","embroidery"]
].map(([id,cat,name,color,fit,desc,edit],i)=>({id,cat,name,color,fit,desc,edit,sizes:sizes[fit].split(' '),fresh:'h2 a2 a1 h3 a6 e6 a0 d7 c0 f4 h5 e2'.split(' ').includes(id)}));
const slides=[
 ['race','The motorsport edit','Off the <i>Track</i>','Shop the edit','racing','Model in a red motorsport jacket at a racing circuit'],
 ['linen','The shirt collection','Natural <i>Ease</i>','Shop shirts','shirts','Model in an olive shirt in a sunlit courtyard'],
 ['denim','Denim essentials','True <i>Blue</i>','Shop denim','denim','Model in a dark denim jacket and light jeans']
];

const facets={
 shirts:[['Checks','h2 a0 h3 e6 d7'],['Stripes','c0 e2 c4'],['Embroidery','h1 e0 d2 e1 e2 h7'],['Prints','h2 e4 e5 h4'],['Textured','d1 e1 b0'],['Denim','e3'],['Solids','e7 h0 b0']],
 tees:[['Graphic','d0 a1 f0 f3 c2 h6 a7'],['Acid wash','a1 a6 f4'],['Polo','c1 f2'],['Popcorn','f2 f5 f6'],['Oversized','b2 f0 d0 f1'],['Full sleeve','a6 f4 f6'],['Back print','a7 h6'],['Studded','f1']],
 jackets:[['Racing','a2'],['Windcheaters','h5 d3'],['Denim','b3']],
 hoodies:[['Acid wash','a3'],['Classic','c7'],['Motorsport','f7']],
 jeans:[['Relaxed','b5'],['Baggy','d4 g7']],
 bottoms:[['Formal','b7 g3'],['Pleated','b4 g2'],['Cargo','b6'],['Mom fit','g0'],['Barrel','g1'],['Baggy','g1 g2'],['Bootcut','d5']],
 tracks:[['Striped','a4'],['Acid wash','g5 d6'],['Training','g4'],['Baggy','a4 g5']],
 shorts:[['Casual','a5'],['Cargo','g6']]
};
const aliases={a0:'checked flannel',h2:'checked printed back print',e2:'old money embroidery contrast stripe chest embroidered',c0:'contrast colour old money striped',e0:'wildlife chest embroidered',h1:'korean floral embroidered',d2:'bottom embroidered korean linen',e1:'bottom embroidered crush fabric',h7:'aesthetic chest embroidered',e4:'bottom print floral',h4:'bottom printed rich cotton',e3:'heavy stonewash',h3:'star checked microchecked',a2:'motorsport race',d0:'F1 motorsport race',f7:'motorsport',h6:'motorsport car stone wash',f2:'press button collar',f0:'anime print',a4:'3 line three line',b2:'drop shoulder',g1:'barrel baggy',b4:'cotton pants',e6:'checked',b0:'linen'};
const looks=[
 ['After hours','h0','g3','The ivory collar picks up the light against burgundy and navy. Finish with loafers.'],
 ['Soft contrasts','h7','g2','Let the cream shirt fall over the pleats. Wide olive trousers balance the long sleeves.'],
 ['Checks in motion','a0','g1','Layer the flannel over a white tee and let the barrel leg curve over your sneakers.'],
 ['A hint of colour','h1','g0','Blush and biscuit keep the palette soft. The tapered hem leaves room for low-tops.'],
 ['Field notes','e0','b6','Match the boxy shirt with loose cargos. Keep the shirt untucked for a clean line.'],
 ['Evening bloom','e1','d5','Leave the embroidered hem on show above black bootcut trousers and a slim shoe.']
];
