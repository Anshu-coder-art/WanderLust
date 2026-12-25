// console.log(mapToken);
const map = new mapboxgl.Map({
  accessToken: mapToken,
  container: "map", // container ID
  center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
  zoom: 9, // starting zoom
});

// console.log(coordinates);

// Create a default Marker and add it to the map.
const marker1 = new mapboxgl.Marker({ color: "red" })
  .setLngLat(listing.geometry.coordinates) //listing.geometry.coordinates
  .setPopup(
    new mapboxgl.Popup({
      offset: 20,
      closeButton: true,
      closeOnClick: false,
      maxWidth: "220px",
      className: "listing-popup",
    }).setHTML(`
      <div class="popup-content">
        <h4>${listing.title}</h4>
        <p>
          <i class="fa-solid fa-location-dot"></i>
          ${listing.location}, ${listing.country}
        </p>
        <small>Exact location shared after booking.</small>
      </div>
    `),
  )
  .addTo(map);
