
{/* let mapToken = "<%= process.env.MAP_TOKEN %>"; // from this i can't directly acces the map token so from the show.ejs 
console.log(mapToken); */}
mapboxgl.accessToken = mapToken; //from the show.ejs i get tnis 
const map = new mapboxgl.Map({
    container: 'map', //contanier id 
    // Choose from Mapbox's core styles, or make your own style with Mapbox Studio
    style: 'mapbox://styles/mapbox/standard',
    center: listing.geometry.coordinates, // firsst longitude then latitude in mapbox(it is basically oppistie )
    zoom: 9,
    // causes pan & zoom handlers not to be applied, similar to
    // .dragging.disable() and other handler .disable() funtions in Leaflet.
    // interactive: false
});

console.log(listing.geometry.coordinates);
const marker = new mapboxgl.Marker({color: "red"})
    .setLngLat(listing.geometry.coordinates) //listing.geometry.coordinates 
    .setPopup(new mapboxgl.Popup({offset: 25})
    .setHTML(`<h4>${listing.location}</h4><p>Exact Location will be wprovided after booking</p>`))
    .addTo(map);
