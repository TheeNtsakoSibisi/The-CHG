let map;
let infoWindow;

function initMap() {

    const southAfricaCenter = { lat: -29.0000, lng: 24.0000 };

    map = new google.maps.Map(document.getElementById("map"), {
        center: southAfricaCenter,
        zoom: 6
    });

    infoWindow = new google.maps.InfoWindow();

    // province search centers
    const searchLocations = [

        { name: "Gauteng", lat: -26.2708, lng: 28.1123 },
        { name: "Western Cape", lat: -33.9180, lng: 18.4233 },
        { name: "KwaZulu-Natal", lat: -29.8587, lng: 31.0218 },
        { name: "Eastern Cape", lat: -33.0153, lng: 27.9116 },
        { name: "Free State", lat: -29.0852, lng: 26.1596 },
        { name: "Limpopo", lat: -23.9045, lng: 29.4689 },
        { name: "Mpumalanga", lat: -25.5653, lng: 30.5279 },
        { name: "North West", lat: -25.8650, lng: 25.6442 },
        { name: "Northern Cape", lat: -28.7282, lng: 24.7499 }

    ];

    searchLocations.forEach(location => {
        searchProvince(location);
    });

}

function searchProvince(location) {

    const service = new google.maps.places.PlacesService(map);

    const request = {
        location: new google.maps.LatLng(location.lat, location.lng),
        radius: 50000,
        keyword: "church"
    };

    service.nearbySearch(request, (results, status) => {

        if (status === google.maps.places.PlacesServiceStatus.OK) {

            results.forEach(place => {

                const name = place.name.toLowerCase();

                if (
                    name.includes("the Church of The Holy Ghost") ||
                    name.includes("the CHG")
                ) {

                    createMarker(place);

                }

            });

        }

    });

}

function createMarker(place) {

    const marker = new google.maps.Marker({
        map: map,
        position: place.geometry.location,
        title: place.name
    });

    marker.addListener("click", () => {

        infoWindow.setContent(
            "<strong>" + place.name + "</strong><br>" +
            (place.vicinity || "")
        );

        infoWindow.open(map, marker);

    });

}