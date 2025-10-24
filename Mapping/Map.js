function initMap() {
  // Coordinates of UST Miguel de Benavides Library
  const ustLibrary = { lat: 14.6094575, lng: 120.9890968 };

  // Create map centered on UST Library
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 17,
    center: ustLibrary,
  });

  // Add marker
  const marker = new google.maps.Marker({
    position: ustLibrary,
    map: map,
    title: "UST Miguel de Benavides Library",
  });

  // Info window
  const infoWindow = new google.maps.InfoWindow({
    content: `<strong>UST Miguel de Benavides Library</strong><br>University of Santo Tomas, España Blvd, Sampaloc, Manila`,
  });

  // Show info window when marker is clicked
  marker.addListener("click", () => {
    infoWindow.open(map, marker);
  });
}

  
