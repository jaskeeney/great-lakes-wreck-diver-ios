// Game-only depth and survey layout for each destination. Names of real wrecks/reefs are inspiration;
// numbered simulated areas are fictional, not additional factual wreck locations.
const ORIGINAL_SITES111=sites.length;
const techGroups111=[
 ['Lake Huron · Michigan','NOAA Thunder Bay National Marine Sanctuary', [['Choctaw',240],['Cornelia B. Windiate',180],['Corsican',160],['Defiance',185],['D.R. Hanna',135],['Etruria',240],['Florida',206],['Isaac M. Scott',175],['John J. Audubon',170],['Monrovia',140],['Newell A. Eddy',168],['Norman',200],['Ohio',240],['Pewabic',165],['W.C. Franz',230]]],
 ['Lake Huron · Michigan','Michigan Underwater Preserves · Thumb Area', [['Santiago',135],['Hunter Savidge',150],['E.P. Door',175],['Governor Smith',190],['Emma Nielson',190],['John McGean',195],['Daniel J. Morrell',210],['Fred Lee',200],['Detroit (1854)',200]]],
 ['Lake Michigan · Michigan','Michigan Underwater Preserves · Southwest', [['Commercial Barge',240],['Potter’s Barge',200],['Ann Arbor No. 5',160],['North Shore Tug',150],['H.C. Akeley',240]]],
 ['Lake Michigan · Wisconsin','NOAA Wisconsin Shipwreck Coast sanctuary FEIS', [['Byron',135],['Floretta',170],['Gallinipper',220],['Helvetia',165],['Home',165],['Robert C. Pringle',240],['Rouse Simmons',165],['Silver Lake',210],['Vernon',210],['Walter B. Allen',170],['Island City',135],['Linda E.',240]]],
 ['Lake Superior · Michigan','Michigan EGLE · Whitefish Point Underwater Preserve', [['John B. Cowle',220],['John Osborne',165],['Superior City',240],['Vienna',145]]],
 ['Lake Erie · Great Lakes','Lake Erie Technical Wreck Diving Guide · published site list', [['Acme (Propeller)',150],['Andrew B',165],['Atlantic',180],['George Whelan',195]]]
];
const legacyAdSite111=sites.findIndex(x=>x.name==='Nelson');
sites[legacyAdSite111].adWreck=true;
for(const [lake,source,list] of techGroups111)for(const [name,depth] of list){
 const req=depth<=150?5:depth<=190?6:7,id=sites.length;
 sites.push({name,lake,depth,depthLabel:depth+' ft · game',type:'Technical wreck survey',kind:id%6,features:['Bow survey','Midship team survey','Stern documentation'],source,model:null,credit:source,description:'Real wreck name from the referenced archive. Original game survey with simulated depth, conditions and layout. Not a chart or real dive plan.',req,adWreck:true,variant:id});
 requirements.push(req);
}
const BASE_SITES111=sites.length;
const destinations111=[
 {id:'chuuk',name:'Chuuk Lagoon Wreck Expedition',region:'Chuuk Lagoon',theme:'Pacific lagoon',color:'#195d70',boat:'Adventure One · Pacific',source:'Chuuk Visitors Bureau · visitchuuk.com',names:['Fujikawa Maru','Shinkoku Maru','San Francisco Maru','Heian Maru','Yamagiri Maru','Fujikawa Maru · deck survey','Heian Maru · stern survey','Shinkoku Maru · bow survey','Yamagiri Maru · exterior survey','Lagoon cargo sector','Lagoon coral garden','Lagoon mooring field','Lagoon patrol sector','Lagoon cargo field','Lagoon reef edge','Lagoon machinery survey','Lagoon propeller station','Lagoon deep survey','Lagoon wide-angle station','Lagoon expedition finale']},
 {id:'florida',name:'Florida Wreck Getaway',region:'Florida Keys',theme:'Tropical Atlantic',color:'#237787',boat:'Adventure One · Keys',source:'NOAA Florida Keys Shipwreck Trail; Visit Florida Keys',names:['Benwood','City of Washington','San Pedro','North America','Adelaide Baker','Amesbury','Duane','Eagle','Thunderbolt','Spiegel Grove','Adolphus Busch Senior','General Hoyt S. Vandenberg','Reef edge survey','Coral garden survey','Mooring field','Sandy channel','Artificial reef sector','Observation ledge','Keys deep survey','Keys expedition finale']},
 {id:'caribbean',name:'Caribbean Dive Vacation',region:'Caribbean · Bonaire',theme:'Clear Caribbean reef',color:'#238d96',boat:'Adventure One · Caribbean',source:'Tourism Corporation Bonaire · bonaireisland.com',names:['1000 Steps','Alice in Wonderland','Andrea I','Andrea II','Bari Reef','Forest','Hilma Hooker','Hilma Hooker · exterior circuit','Reef garden','Reef wall','Sandy reef channel','Coral arch survey','Reef fish station','Shallow lagoon','Deep reef edge','Night reef station','Reef conservation survey','Reef plateau','Reef panorama','Caribbean expedition finale']},
 {id:'scapa',name:'Scapa Flow Wreck Expedition',region:'Scapa Flow',theme:'Cold northern waters',color:'#344c62',boat:'Adventure One · Orkney',source:'Scapa Flow Wrecks · scapaflowwrecks.com',names:['SMS Dresden','SMS Cöln','SMS Karlsruhe','SMS Brummer','SMS Kronprinz Wilhelm','SMS Markgraf','SMS König','James Barrie','Tabarka','SMS Dresden · exterior circuit','SMS Cöln · exterior circuit','SMS Karlsruhe · exterior circuit','SMS Brummer · exterior circuit','Survey mooring sector','Cold-water hull survey','Sandy seabed survey','Blockship observation sector','Northern reef station','Deep exterior survey','Orkney expedition finale']},
 {id:'cave',name:'Cave Diving Adventure',region:'Fictional caves',theme:'Limestone overhead',color:'#29434b',boat:'Adventure One · Caverns',source:'Original fictional game routes',names:['Crystal Entrance','Blue Arch','Lantern Passage','Echo Hall','Twin Columns','Silver Chamber','Lost Spring','Crescent Tunnel','Glass Corridor','Amber Gallery','Limestone Gate','Silent Basin','Moon Pool','Sapphire Siphon','Hidden Alcove','White Vault','Shadow Passage','North Passage','Deep Gallery','Crystal Expedition Finale']}
];
for(const d of destinations111){
 d.sites=[];
 d.names.forEach((name,j)=>{
  const id=sites.length,depth=d.id==='cave'?35+(j%6)*5:d.id==='scapa'?55+(j%8)*10:35+(j%11)*10,
  req=d.id==='cave'?21:depth>100?1:depth>60?9:0;
  const fictional=d.id==='cave'||j>=(d.id==='florida'?12:d.id==='chuuk'?5:d.id==='scapa'?9:7);
  const reef=d.id==='caribbean'&&j!==6&&j!==7||d.id==='florida'&&j>=12;
  const features=d.id==='cave'?['Entrance marker','Route checkpoint','Return marker']:reef?['Habitat photograph','Buddy reef observation','Panorama station']:['Exterior survey marker','Buddy documentation','Wide-angle survey'];
  sites.push({name,lake:d.region,depth,depthLabel:depth+' ft · game',type:d.id==='cave'?'Fictional overhead route':reef?'Game reef survey':'Game wreck survey',kind:j%6,features,source:d.source,model:null,credit:d.source,description:(fictional?'Fictional survey route or sector. ':'Real site name; original stylized game survey. ')+'All depths, layout, objectives and conditions are invented for entertainment; not a dive guide.',req,destination:d.id,fictional,reef,variant:j});
  requirements.push(req);d.sites.push(id);
 });
}
