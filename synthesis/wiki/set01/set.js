(()=>{
 const el=id=>document.getElementById(id),grid=document.querySelector('section'),names=['Rot','Orange','Gelb','Grün','Türkis','Blau','Indigo'],type={character:'Charakter',spell:'Zauber',follower:'Verbündeter'},band=['Grau','Weiß','Grün','Blau','Lila','Orange','Türkis','Gold']
 const colors=c=>c[4].map(i=>names[i]).join(' → ')||'Neutral'
 const search=set01.map(c=>[c[0],c[1],type[c[3]],colors(c),c[7],c[8],c[9]?'Passiv':''].join(' ').toLowerCase())
 let start=0,rows=[]
 function add(parent,tag,text){const node=document.createElement(tag);node.textContent=text;parent.append(node);return node}
 function show(){
  grid.replaceChildren()
  el('prev').disabled=start===0;el('next').disabled=start+24>=rows.length
  document.querySelector('output').textContent=rows.length?(start+1)+'–'+Math.min(start+24,rows.length)+' / '+rows.length:'Keine Treffer'
  for(const c of rows.slice(start,start+24)){
   const a=add(grid,'article','')
   add(a,'small',c[0]+' · '+c[2]+' · '+type[c[3]])
   add(a,'h2',c[1]);add(a,'div',colors(c)+' · Schrift '+band[c[5]])
   add(a,'p','Aktiv · '+c[7]);if(c[8])add(a,'p','Passiv · '+c[8])
   const label=(c[9]?'Passiv · ':'')+(c[6]?'Eigenes Motiv':'Ersatzgrafik')
   if([110369,110370,110371,110372].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc1009-1012.html#card-'+c[0]
   else if([110357,110358,110359,110360,110361,110362,110363,110364,110365,110366,110367,110368].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc997-1008.html#card-'+c[0]
   else if([110345,110346,110347,110348,110349,110350,110351,110352,110353,110354,110355,110356].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc985-996.html#card-'+c[0]
   else if([110333,110334,110335,110336,110337,110338,110339,110340,110341,110342,110343,110344].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc973-984.html#card-'+c[0]
   else if([110321,110322,110323,110324,110325,110326,110327,110328,110329,110330,110331,110332].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc961-972.html#card-'+c[0]
   else if([110309,110310,110311,110312,110313,110314,110315,110316,110317,110318,110319,110320].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc949-960.html#card-'+c[0]
   else if([110297,110298,110299,110300,110301,110302,110303,110304,110305,110306,110307,110308].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc937-948.html#card-'+c[0]
   else if([110285,110286,110287,110288,110289,110290,110291,110292,110293,110294,110295,110296].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc925-936.html#card-'+c[0]
   else if([110273,110274,110275,110276,110277,110278,110279,110280,110281,110282,110283,110284].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc913-924.html#card-'+c[0]
   else if([110261,110262,110263,110264,110265,110266,110267,110268,110269,110270,110271,110272].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc901-912.html#card-'+c[0]
   else if([110249,110250,110251,110252,110253,110254,110255,110256,110257,110258,110259,110260].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc889-900.html#card-'+c[0]
   else if([110237,110238,110239,110240,110241,110242,110243,110244,110245,110246,110247,110248].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc877-888.html#card-'+c[0]
   else if([110225,110226,110227,110228,110229,110230,110231,110232,110233,110234,110235,110236].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc865-876.html#card-'+c[0]
   else if([110213,110214,110215,110216,110217,110218,110219,110220,110221,110222,110223,110224].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc853-864.html#card-'+c[0]
   else if([110201,110202,110203,110204,110205,110206,110207,110208,110209,110210,110211,110212].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc841-852.html#card-'+c[0]
   else if([110189,110190,110191,110192,110193,110194,110195,110196,110197,110198,110199,110200].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc829-840.html#card-'+c[0]
   else if([110148,110167,110168,110169,110170,110171,110172,110184,110185,110186,110187,110188].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc817-828.html#card-'+c[0]
   else if([110126,110127,110128,110129,110130,110131,110132,110143,110144,110145,110146,110147].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc805-816.html#card-'+c[0]
   else if([110114,110115,110116,110117,110118,110119,110120,110121,110122,110123,110124,110125].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc793-804.html#card-'+c[0]
   else if([110102,110103,110104,110105,110106,110107,110108,110109,110110,110111,110112,110113].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc781-792.html#card-'+c[0]
   else if([110090,110091,110092,110093,110094,110095,110096,110097,110098,110099,110100,110101].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc769-780.html#card-'+c[0]
   else if([110078,110079,110080,110081,110082,110083,110084,110085,110086,110087,110088,110089].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc757-768.html#card-'+c[0]
   else if([110071,110072,110073,110074,110075,110076,110077,200757,200760,200763,200766,200769].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc745-756.html#card-'+c[0]
   else if([110065,110066,110067,110068,110069,110070,200741,200742,200743,200745,200747,200749].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc733-744.html#card-'+c[0]
   else if([110059,110060,110061,110062,110063,110064,200725,200736,200737,200738,200739,200740].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc721-732.html#card-'+c[0]
   else if([110053,110054,110055,110056,110057,110058,200709,200712,200715,200719,200721,200723].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc709-720.html#card-'+c[0]
   else if([110047,110048,110049,110050,110051,110052,200688,200694,200697,200700,200703,200706].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc697-708.html#card-'+c[0]
   else if([110041,110042,110043,110044,110045,110046,200662,200665,200668,200679,200682,200685].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc685-696.html#card-'+c[0]
   else if([110036,110037,110038,110039,110040,200651,200654,200656,200659,300893,300894,300895].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc673-684.html#card-'+c[0]
   else if([110030,110031,110032,110033,200638,200641,200645,200648,300886,300888,300890,300892].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc661-672.html#card-'+c[0]
   else if([110026,110027,110028,110029,200626,200630,200632,200635,300879,300880,300881,300884].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc649-660.html#card-'+c[0]
   else if([100333,100334,110024,110025,200613,200617,200620,200623,300875,300876,300877,300878].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc637-648.html#card-'+c[0]
   else if([100321,100322,100323,100324,200589,200604,200607,200610,300851,300854,300857,300874].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc625-636.html#card-'+c[0]
   else if([100317,100318,100319,100320,200582,200586,200587,200588,300839,300842,300845,300848].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc613-624.html#card-'+c[0]
   else if([100312,100313,100314,100316,200570,200573,200576,200579,300790,300793,300796,300836].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc601-612.html#card-'+c[0]
   else if([100298,100305,100310,100311,200558,200561,200564,200567,300776,300779,300782,300787].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc589-600.html#card-'+c[0]
   else if([100293,100295,100296,100297,200545,200549,200552,200555,300741,300744,300747,300773].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc577-588.html#card-'+c[0]
   else if([100289,100290,100291,100292,200533,200536,200539,200542,300727,300730,300733,300738].includes(+c[0]))add(a,'a',label+' ansehen').href='../cards/full/uc565-576.html#card-'+c[0]
   else if(c[0]>=410181&&c[0]<=410252)add(a,'a',label+' ansehen').href=(37+Math.floor((c[0]-410181)/24))+'.html#c'+c[0]
   else add(a,'small',label)
  }
 }
 function filter(){
  const q=el('query').value.toLowerCase().trim().split(/\s+/),r=el('rarity').value,b=el('art').value
  rows=set01.filter((c,i)=>(!r||c[2]===r)&&(!b||+c[6]===+b)&&q.every(x=>search[i].includes(x)))
  start=0;show()
 }
 document.querySelector('form').onsubmit=e=>e.preventDefault()
 document.querySelector('form').oninput=filter
 el('next').onclick=()=>{start+=24;show()}
 el('prev').onclick=()=>{start-=24;show()}
 filter()
})()
