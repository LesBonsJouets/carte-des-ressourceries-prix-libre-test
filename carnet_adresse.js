//tout en français pour faciliter les modifications.
let adresses = [
	{	/*============EXEMPLE EXEMPLE============*/
		
		/*Ceci est un exemple. Retirer la ligne du dessous pour activer sur la carte*/
		disabled:true,
		/*Chaque ligne est facultative*/
		
		/*Le nom*/
		nom:'Ma super ressourcerie',
		description_courte:"Texte d'exemple.",
		
		/*La position GPS, allant sur https://www.openstreetmap.org,
		puis faire clic-droit sur la position et "centrer".
		La position sera dans la barre d'adresse.*/
		GPS:[0,0],
		
		/*adresse postale*/
		adresse:"5, rue - 99000 Ville",
		
		/*Liste des horaires du lundi au dimanche*/
		horaire:["⌀","⌀","⌀","⌀","⌀","⌀","⌀"],
		
		/*Informations de contact*/
		telephone:"0123456789",
		email:"spam@example.com",
		siteweb:"https://example.com",
		
		/*Le texte à afficher à la place du lien*/
		siteweb_nom:"Le site web de la ressourcerie",
		
		/*Pour plus tard*/
		logo:"Pas encore implémenté.",
		categorie:null
		/*============FIN EXEMPLE FIN EXEMPLE============*/
	},
	{	/*============Les Bons Jouets============*/
		nom:'Les Bons Jouets',
		GPS:[47.715734,-2.201997],
		description_courte:'Jeux, jouets, divertissements',
		adresse:"7, la Croix de la Route - 56220 PEILLAC",
		horaire:["⌀","⌀","⌀","⌀","13h30 - 16h00","10h00 - 18h00","⌀"],
		telephone:'+33667420969',
		email:'lesbonsjouets56@gmail.com ',
		siteweb:'		https://www.facebook.com/people/Association-Les-Bons-Jouets/100063671133700/',
		siteweb_nom:'page facebook',
		couleur:"R",
	},
	{	/*============Les Meubles de l'Asso============*/
		nom:'Les Meubles de l\'Asso',
		GPS:[47.703002,-2.226641],
		description_courte:'Meubles, Art, Livres, Décoration',
		adresse:"grand hangar à la Bécharderie sur la route de Prameux<br />56220 PEILLAC",
		horaire:["⌀","⌀","⌀","⌀","09h30 - 12h30","⌀","⌀"],
		telephone:'+33667420969',
		siteweb:'https://www.facebook.com/profile.php?id=61572315757572',
		siteweb_nom:'page facebook',
		couleur:"B",
	},
	{	/*============Demain En Mains============*/
		nom:'Demain En Mains',
		GPS:[47.643443, -2.163582],
		description_courte:'Ressourcerie',
		adresse:"330, rue de Brancheleux - 56350 Allaire",
		horaire:["⌀","⌀","⌀","⌀","⌀","10h00 - 18h00", "⌀"],
		telephone:'+33646039590',
		email:'recycleriedem@gmail.com',
		siteweb:'https://www.facebook.com/profile.php?id=61573835180170',
		siteweb_nom:'page facebook',
		couleur:"G",
	},
	{	/*============Ressourcerie de Questember============*/
		nom:'Ressourcerie de Questembert',
		GPS:[47.665899,-2.435341],
		description_courte:'Objets du quotidien en seconde main',
		adresse:"20, rue Charles Coulomb - 56230 Questembert",
		horaire:["⌀","⌀","13h30 - 17h30","⌀","13h30 - 17h30 ","10h00 - 12h00 & 13h30 - 18h00", "⌀"],
		telephone:'+33757083612',
		siteweb:'https://ressourceriequestembert.fr',
		siteweb_nom:'Site web Ressourcerie de Questembert',
		couleur:"G",
	},
	{	/*============La Tri-Dimension============*/
		disabled:true,
		nom:'La Tri-Dimension',
		GPS:[47.713840, -2.215089],
		description_courte:'Ressourcerie',
		adresse:"3, rue Marcel Callo - 56220 PEILLAC",
		horaire:["⌀","⌀","14h00 - 18h00","⌀","12h00 - 18h00","9h30 - 12h30 & 14h00 - 18h00", "⌀"],
		siteweb:'https://www.facebook.com/groups/943718017038941',
		siteweb_nom:'page facebook',
	}
];

let pointsrelais = [
	{GPS:[47.712719,-2.220979],adresse:"1 rue mgr trégaro 56220 PEILLAC",nom:"PEILLAC - Parking"},
	{GPS:[47.738345,-2.212302],adresse:"rue de l'oust 56200 LES FOUGERÊTS",nom:"LES FOUGERETS - Mag 56"},
	{GPS:[47.683964,-2.214337],adresse:"place de l' Eglise - Parking de la chataigneraie 56220 SAINT-JACUT-LES-PINS",nom:"SAINT JACUT LES PINS - Parking"},
	{GPS:[47.743495,-2.209362],adresse:"rue du Stade 56200 LES FOUGERÊTS",nom:"LES FOUGERETS - Stade"},
	{GPS:[47.745567,-2.250379],adresse:"rue du petit moulin 56200 SAINT-MARTIN-SUR-OUST",nom:"SAINT MARTIN SUR OUST - Parking"},
	{GPS:[47.648966,-2.236030],adresse:"rue la mairie 56350 SAINT-GORGON",nom:"SAINT GORGON - Le Bourg"},
	{GPS:[47.698157,-2.146799],adresse:"rue du Chandelier 56350 SAINT-VINCENT-SUR-OUST",nom:"SAINT VINCENT SUR OUST - Mulotière"},
	{GPS:[47.673988,-2.298929],adresse:"rue de l' hermitage 56220 MALANSAC",nom:"MALANSAC - Hermitage"},
	{GPS:[47.682867,-2.138788],adresse:"lieu dit La Vacherie 56350 SAINT-VINCENT-SUR-OUST",nom:"SAINT VINCENT SUR OUST - Dechetterie"},
	{GPS:[47.727454,-2.134073],adresse:"rue du calvaire 56200 LA GACILLY",nom:"GLENAC - Mairie"},
	{GPS:[47.632079,-2.173114],adresse:"rue Edison 56350 ALLAIRE",nom:"ALLAIRE - Tri Verre"},
	{GPS:[47.634850,-2.168022],adresse:"rue Chanoine Dreano 56350 ALLAIRE",nom:"ALLAIRE - Collège 2"},
	{GPS:[47.636968,-2.162556],adresse:"rue de redon 56350 ALLAIRE",nom:"ALLAIRE - Poste"},
	{GPS:[47.632299,-2.277929],adresse:"lieu dit Ville Neuve 56220 CADEN",nom:"CADEN - Tri Verre"},
	{GPS:[47.766220,-2.135801],adresse:"allée des Primevères 56200 LA GACILLY",nom:"LA GACILLY - Services Techniques"},
	{GPS:[47.626075,-2.163271],adresse:"zone industrielle Sainte Anne 56350 ALLAIRE",nom:"ALLAIRE - Dechetterie"},
	{GPS:[47.767383,-2.130296],adresse:"rue Antoine de Monteil 56200 LA GACILLY",nom:"LA GACILLY - Archers"},
	{GPS:[47.597086,-2.238358],adresse:"rue du chemin creux 56350 BÉGANNE",nom:"BEGANNE - Cimetière"},
	{GPS:[47.771147,-2.324131],adresse:"rue de Lorette 56140 SAINT-CONGARD",nom:"SAINT CONGARD - Tri verre"},
	{GPS:[47.818123,-2.277295],adresse:"6 rue du stade 56140 RUFFIAC",nom:"RUFFIAC - Parking"},
	{GPS:[47.747540,-2.105178],adresse:"rue de l' Ecole 56200 COURNON",nom:"COURNON - Parking"},
	{GPS:[47.640548,-2.122782],adresse:"rue des jonquilles 56350 SAINT-JEAN-LA-POTERIE",nom:"SAINT JEAN LA POTERIE - Lavoir"},
	{GPS:[47.805196,-2.139760],adresse:"chemin de l'épine 56910 CARENTOIR",nom:"CARENTOIR - Déchetterie"},
	{GPS:[47.667625,-2.105688],adresse:"rue de la mairie 56350 SAINT-PERREUX",nom:"SAINT PERREUX - Ecole"},
	{GPS:[47.838643,-2.223779],adresse:"rue de la Mairie - Parking de la forge 56140 TRÉAL",nom:"TREAL - Parking"},
	{GPS:[47.785867,-2.106448],adresse:"lieu dit Lande saint Pierre - La Gacilly 56200 LA GACILLY",nom:"LA CHAPELLE GACELINE - Mairie"},
	{GPS:[47.648783,-2.095111],adresse:"rue de l'oust 35600 REDON",nom:"REDON - L' Oust"},
	{GPS:[47.651062,-2.093085],adresse:"rue Lucien Poulard 35600 REDON",nom:"REDON - Piscine"},
	{GPS:[47.652550,-2.091805],adresse:"3 rue charles sillard 35600 REDON",nom:"REDON - Sillard"},
	{GPS:[47.697812,-2.362735],adresse:"rue de Taillis 56220 PLUHERLIN",nom:"PLUHERLIN - Mag 56"},
	{GPS:[47.661476,-2.084799],adresse:"avenue de brocéliande 35600 REDON",nom:"REDON - Brocéliande"},
	{GPS:[47.645087,-2.091890],adresse:"rue Jean Mermoz 35600 REDON",nom:"REDON - Mermoz"},
	{GPS:[47.832575,-2.313354],adresse:"aire la lande des arches 56140 RUFFIAC",nom:"RUFFIAC - Déchetterie"},
	{GPS:[47.672946,-2.367350],adresse:"rond point de l'épine 56220 LIMERZEL",nom:"LIMERZEL - Déchetterie"},
	{GPS:[47.664695,-2.075987],adresse:"avenue des nouies 35600 REDON",nom:"REDON - Sébilleau"},
	{GPS:[47.639280,-2.357074],adresse:"rue de la Mairie - maison médicale 56220 LIMERZEL",nom:"LIMERZEL - Mairie"},
	{GPS:[47.668780,-2.071345],adresse:"7 rue de briangaud - La Redonnerie 35600 REDON",nom:"REDON - Reclyclerie"},
	{GPS:[47.703783,-2.065227],adresse:"rue Rampono 35600 BAINS-SUR-OUST",nom:"BAIN SUR OUST - Salle Polyvalente"},
	{GPS:[47.775777,-2.076080],adresse:"rue du puits 35550 SIXT-SUR-AFF",nom:"SIXT SUR AFF - Salle des fetes"},
	{GPS:[47.597313,-2.109050],adresse:"rue du verger du prieuré 56350 RIEUX",nom:"RIEUX - Point Verres"},
	{GPS:[47.757594,-2.376786],adresse:"rue duguesclin 56140 PLEUCADEUC",nom:"PLEUCADEUC - Duguesclin"},
	{GPS:[47.661116,-2.064125],adresse:"rue de la Riaudaie 35600 REDON",nom:"REDON - Lanrua"},
	{GPS:[47.642246,-2.069093],adresse:"rue d'Ahaut 44460 SAINT-NICOLAS-DE-REDON",nom:"SAINT NICOLAS DE REDON - Mairie"},
	{GPS:[47.821916,-2.092601],adresse:"lieu dit le Temple 56910 CARENTOIR",nom:"CARENTOIR - Le Temple"},
	{GPS:[47.787741,-2.065985],adresse:"lieu dit bel air 35550 SIXT-SUR-AFF",nom:"SIXT SUR AFF - Déchetterie"},
	{GPS:[47.835346,-2.351199],adresse:"rue du clos minio 56140 MISSIRIAC",nom:"MISSIRIAC - Tri sélectif"},
	{GPS:[47.628463,-2.054653],adresse:"chemin de Quinsignac 44460 SAINT-NICOLAS-DE-REDON",nom:"SAINT NICOLAS DE REDON - Dechetterie"},
	{GPS:[47.823380,-2.067223],adresse:"rue du houx - Carentoir 56910 CARENTOIR",nom:"QUELNEUC - Parking"},
	{GPS:[47.580291,-2.358227],adresse:"place des Jardins 56130 PÉAULE",nom:"PEAULE - Pl des jardins"},
	{GPS:[47.694498,-2.017786],adresse:"Zone d'activité La lande du Guenet 35600 SAINTE-MARIE",nom:"SAINTE MARIE - Dechetterie"},
	{GPS:[47.585215,-2.045488],adresse:"4 rue de l'Hôtel Denis 44460 FÉGRÉAC",nom:"FÉGRÉAC - Rue Danoterie"},
	{GPS:[47.744227,-2.436927],adresse:"lieu dit l'assencie 56230 MOLAC",nom:"MOLAC - Parking"},
	{GPS:[47.689055,-2.003540],adresse:"rue les ardoisières 35600 SAINTE-MARIE",nom:"SAINTE MARIE - Les Ardoisières D65"},
	{GPS:[47.665517,-2.436767],adresse:"rue Abbé edme mariotte 56230 QUESTEMBERT",nom:"QUESTEMBERT - Déchetterie"},
	{GPS:[47.583457,-2.039490],adresse:"rue de la Prèverie - Cimetière 44460 FÉGRÉAC",nom:"FÉGRÉAC - Cimetière"},
	{GPS:[47.817686,-2.023267],adresse:"rue du clos de Lourmette 35550 BRUC-SUR-AFF",nom:"BRUC SUR AFF - Stade"},
	{GPS:[47.781369,-2.438172],adresse:"rue du presbytère 56140 BOHAL",nom:"BOHAL - Eglise"},
	{GPS:[47.647032,-1.997619],adresse:"rue des chenes 44460 AVESSAC",nom:"AVESSAC - Dechetterie"},
	{GPS:[47.649840,-1.994570],adresse:"6281 rue de Redon 44460 AVESSAC",nom:"AVESSAC - Complexe Sportif"},
	{GPS:[47.653534,-1.990462],adresse:"11 rue de la Gare 44460 AVESSAC",nom:"AVESSAC - Bascule"},
	{GPS:[47.662170,-2.455939],adresse:"rue de la croix 56230 QUESTEMBERT",nom:"QUESTEMBERT - Proxi"},
	{GPS:[47.820425,-2.440312],adresse:"parc d' activité du gros chêne  56460 SÉRENT",nom:"SERENT - Déchetterie"},
	{GPS:[47.719042,-1.975418],adresse:"aire de la mairie 35660 RENAC",nom:"RENAC - Mairie"},
];
