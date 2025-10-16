
//set the map height according to the window. It's set to a fixed value in CSS before the JS is loaded.
document.getElementById("map").style.height = (window.innerHeight + "px");

//LEAFLET CONFIGURATION - init
//var map = L.map('map').setView([47.67348,-2.30558], 13);


//LEAFLET CONFIGURATION - overlay + layers (OpenStreetMap + google + IGN.fr)
var osm =		   L.tileLayer("http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"),
	ign = L.tileLayer("https://data.geopf.fr/wmts?&REQUEST=GetTile&SERVICE=WMTS&VERSION=1.0.0&STYLE=normal&TILEMATRIXSET=PM&FORMAT=image/jpeg&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}",{minZoom : 0, maxZoom : 18, attribution : "IGN-F/Geoportail", tileSize : 256}),
	googleSat =	 L.tileLayer('http://{s}.google.com/vt?lyrs=s&x={x}&y={y}&z={z}',	{maxZoom: 20, subdomains:['mt0','mt1','mt2','mt3']}),
	googleTerrain = L.tileLayer('http://{s}.google.com/vt?lyrs=p&x={x}&y={y}&z={z}',	{maxZoom: 20,subdomains:['mt0','mt1','mt2','mt3']}),
	googleHybrid =  L.tileLayer('http://{s}.google.com/vt?lyrs=s,h&x={x}&y={y}&z={z}',	{maxZoom: 20,subdomains:['mt0','mt1','mt2','mt3']});

var baseMaps = {
	"OpenStreetMap": osm,
	"IGN.fr Satellite":ign,
	"Google Satellite": googleSat,
	"Google Satellite + noms": googleHybrid,
	"Google Relief": googleTerrain,
};

var overlays =  {//add any overlays here

	};
	
	var my_overlays = {};


//LEAFLET CONFIGURATION - default overlay
//osm.addTo(map);




var RelayIconObject = L.Icon.extend({
	options: {
		//shadowUrl: './img/pinRelay-shadow.png',
		iconSize:	 [35, 63],
		//shadowSize:   [53, 34],
		iconAnchor:   [13, 61],
		//shadowAnchor: [0, 32],
		popupAnchor:  [0, -55]
	}
});
var LeafIcon = L.Icon.extend({
	options: {
		shadowUrl: './img/pin-shadow.png',
		iconSize:	 [36, 62],
		shadowSize:   [53, 34],
		iconAnchor:   [17, 61],
		shadowAnchor: [0, 32],
		popupAnchor:  [0, -55]
	}
});
var pinIconW = new LeafIcon({iconUrl: './img/pinW.png'})
var pinIconR = new LeafIcon({iconUrl: './img/pinR.png'})
var pinIconG = new LeafIcon({iconUrl: './img/pinG.png'})
var pinIconB = new LeafIcon({iconUrl: './img/pinB.png'})
var pinIconB = new LeafIcon({iconUrl: './img/pinB.png'})
var RelayIcon = new RelayIconObject({iconUrl: './img/pinRelay.png'})
	
L.icon = function (options) {
	return new L.Icon(options);
};

let dayofweek = ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

let ressourceriesgroup = L.layerGroup();
for( let ressourcerie of adresses){
	
	my_overlays["Ressourceries"] = ressourceriesgroup;
	
	if(ressourcerie.disabled)
		continue
	let label = "";
	if(ressourcerie.nom)
		label += "<b>" + ressourcerie.nom+"</b><br />";
	if(ressourcerie.description_courte)
		label += "<i>" + ressourcerie.description_courte+"</i><br />";
	if(ressourcerie.adresse)
		label += "📌" + ressourcerie.adresse+"<br />";
	if(ressourcerie.telephone)
		label += "☎ <a href=\"tel:" + ressourcerie.telephone + "\"/>" + ressourcerie.telephone + "</a><br />";
	if(ressourcerie.siteweb && ressourcerie.siteweb_nom)
		label += "🌐 <a href=" + ressourcerie.siteweb + ">" + ressourcerie.siteweb_nom + "</a><br />";
	if(ressourcerie.email)
		label += "📧 <a href=\"mailto:" + ressourcerie.email + "\"/>"+ressourcerie.email + "</a><br />";
	
	if(ressourcerie.horaire)
		for(let [i, day] of dayofweek.entries())
		{
			label += "📅⏰" + day + ": " + ressourcerie.horaire[i] + "<br />";
		}
		
	let thisIcon = pinIconW;
	switch (ressourcerie.couleur)
	{
		case "R":
			thisIcon = pinIconR;
			break;
		case "G":
			thisIcon = pinIconG;
			break;
		case "B":
			thisIcon = pinIconB;
			break;
		default:
			thisIcon = pinIconW;
			break;
	}

	L.marker(
		[ressourcerie.GPS[0],ressourcerie.GPS[1]],
		{icon: thisIcon}).bindPopup(label, { maxWidth: 9999, maxHeight: 9999}).addTo(ressourceriesgroup);
}
	let relaisgroup = L.layerGroup();
for( let pointrelais of pointsrelais){
	

	my_overlays["Point Relais"] = relaisgroup;
	
	if(pointrelais.disabled)
		continue
	let label = "";
	if(pointrelais.nom)
		label += "<b>" + pointrelais.nom+"</b><br />";
	if(pointrelais.adresse)
		label += "📌" + pointrelais.adresse+"<br />";
	label += "<a href=\"https://siroco.lerelais.org/index.php?do=pointsdecollecte/maplci&action=getPaLci\">Carte des points Le Relais</a><br />";
	label += "<a href=\"https://www.lerelais.org/\">Site internet Le Relais</a>";
	
	let thisIcon = RelayIcon;

	L.marker(
		[pointrelais.GPS[0],pointrelais.GPS[1]],
		{icon: thisIcon}).bindPopup(label, { maxWidth: 9999, maxHeight: 9999}).addTo(relaisgroup);
}

var map = L.map('map', {
	center: [47.67348, -2.30558],
	zoom: 13,
	layers: [osm, ressourceriesgroup]
});

L.control.layers(baseMaps,overlays, {position: 'bottomleft'}).addTo(map);
var layerControl = L.control.layers(null, my_overlays).addTo(map);
