const request = require("postman-request");

// Geocoding: Process of taking an address and converting that into a latitude and longitude coordinate pair

// Goal: Print the lat/long for Los Angeles
// 1. Fire off a new request to the URL explored in browser
// 2. Have the request module parse it as JSON
// 3. Print both the lat and long to the terminal
// 4. Test your work!

// Goal: Handle errors for geocoding request
// 1. Setup an error handler for low-level errors
// 2. Test by disabling network request and running the PP
// 3. Setup errror handling for no matching results
// 4. Test by altering the search term and running the app

// forward geocoding request to Mapbox
// const mapboxUrl =
//   "https://api.mapbox.com/geocoding/v5/mapbox.places/philadelphia.json?access_token=pk.eyJ1IjoibWRha2l3YXMiLCJhIjoiY21lc2wwMzNnMDQ0YjJtcTN4cmxvMXE5aSJ9.kRvNYBRlijCvJfwMpbWYPg";
// request({ url: mapboxUrl, json: true }, (error, response) => {
//   if (error) {
//     console.log("Unable to connect to location service.");
//   } else if (response.body.features.length === 0) {
//     console.log("Unable to find location. Try another search.");
//   } else {
//     const location = response.body.features[0];
//     const longitude = location.center[0];
//     const latitude = location.center[1];
//     console.log(`${longitude}, ${latitude}`);
//   }
// });

// const geocode = (address, callback) => {
//   // encodeURIComponent() allows for a safe url
//   const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
//     address
//   )}.json?access_token=pk.eyJ1IjoibWRha2l3YXMiLCJhIjoiY21lc2wwMzNnMDQ0YjJtcTN4cmxvMXE5aSJ9.kRvNYBRlijCvJfwMpbWYPg`;

//   request({ url: url, json: true }, (error, response) => {
//     if (error) {
//       callback("Unable to connect to location service.", undefined);
//     } else if (response.body.features.length === 0) {
//       callback("Unable to find location. Try another search.", undefined);
//     } else {
//       callback(undefined, {
//         latitude: response.body.features[0].center[1],
//         longitude: response.body.features[0].center[0],
//         location: response.body.features[0].place_name,
//       });
//     }
//   });
// };

// Goal: Use both destructuring and property shorthand in weather app
// 1. Use destructuring in app.js, forecast.js, and geocode.js
// 2. Use property shorthand in forecast.js and geocode.js
// 3. Test your work and ensure app still works

const geocode = (address, callback) => {
  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
    address
  )}.json?access_token=pk.eyJ1IjoibWRha2l3YXMiLCJhIjoiY21lc2wwMzNnMDQ0YjJtcTN4cmxvMXE5aSJ9.kRvNYBRlijCvJfwMpbWYPg`;

  request({ url, json: true }, (error, { body }) => {
    if (error) {
      callback("Unable to connect to location service.", undefined);
    } else if (body.features.length === 0) {
      callback("Unable to find location. Try another search.", undefined);
    } else {
      callback(undefined, {
        latitude: body.features[0].center[1],
        longitude: body.features[0].center[0],
        location: body.features[0].place_name,
      });
    }
  });
};

module.exports = geocode;
