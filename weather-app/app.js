// console.log("Starting");

// setTimeout(() => {
//   // one of the most basic asynchonous functions that Node provides => allows to runcode after a specific amount of time has passed
//   console.log("2 Second Timer");
// }, 2000);

// setTimeout(() => {
//   console.log("0 Second Timer");
//   // why is this console.log() printing after the console.log("Stopping") if we're not waiting any time at all?
// }, 0);

// console.log("Stopping");

////////////////////
const geocode = require("./utils/geocode");
const forecast = require("./utils/forecast");

// geocode("Boston", (error, data) => {
//   // it's common convention to see two arguments passed to callbacks: error if things went poorly or data if things went well. Only one will have a value, and the other will be undefined which allow us to conditionally check what's going on
//   console.log("Error", error);
//   console.log("Data", data);
// });

// Goal: Create a reusable function for getting the forecast
// 1. Setup the "forecast" function in utils/forecast.js
// 2. Require the function in app.js and call it as shown below
// 3. The forecast function should have three potential calls to callback:
//    - Low level error, pass string for error
//    - Coordinate error, pass string for error
//    - Success, pass forecast string for data (same format as from before)

// forecast(-75.7088, 44.1545, (error, data) => {
//   console.log("Error", error);
//   console.log("Data", data);
// });

////////////////////

// geocode("Boston", (error, data) => {
//   if (error) return console.log(error);

//   forecast(data.latitude, data.longitude, (error, forecastData) => {
//     if (error) return console.log(error);
//     console.log(data.location);
//     console.log(forecastData);
//   });
// });

// Goal: Accept location via command line argument
// 1. Access the command line argument w/o yargs
// 2. Use the string value as the input for geocode
// 3. Only geocode if a location was provided
// 4. Test you work w/ a couple locations

// const address = process.argv[2];
// if (address) {
//   geocode(address, (error, data) => {
//     if (error) return console.log(error);

//     forecast(data.latitude, data.longitude, (error, forecastData) => {
//       if (error) return console.log(error);
//       console.log(data.location);
//       console.log(forecastData);
//     });
//   });
// } else {
//   console.log("Please provide an address.");
// }

// Goal: Use both destructuring and property shorthand in weather app
// 1. Use destructuring in app.js, forecast.js, and geocode.js
// 2. Use property shorthand in forecast.js and geocode.js
// 3. Test your work and ensure app still works

const address = process.argv[2];
if (address) {
  geocode(address, (error, { latitude, longitude, location } = {}) => {
    // THIS CASE IS ONLY VALID IF THROWN AN ERROR: if function is called and no argument passed, have to provide default value using ES6's default function parameters syntax. Otherwise, would be destructuring undefined which would throw an error
    if (error) return console.log(error);

    forecast(latitude, longitude, (error, forecastData) => {
      if (error) return console.log(error);
      console.log(location);
      console.log(forecastData);
    });
  });
} else {
  console.log("Please provide an address.");
}
