const request = require("postman-request");
// const url =
//   "https://api.weatherstack.com/current?access_key=d79e90cb5e3a88949908e6c0b524281e&query=37.8367,-122.4233&units=f";

// request({ url: url, json: true }, (error, response) => {
//   // setting 'json: true' tells request() to parse the response as a JSON (it'll already be an object) so there's no need to parse it
//   //   const data = JSON.parse(response.body);
//   //   console.log(data.current);
//   //   console.log(response.body.current);

//   // error handling => when there's no network request, error argument contains a value and response doesn't (undefined)
//   if (error) {
//     console.log("Unable to connect to weather service.");
//   } else if (response.body.error) {
//     console.log("Unable to find location.");
//   } else {
//     // Goal: Print a small forecast to the user
//     // 1. Print: "It is currently 9 degrees out. It feels like 5 degrees out."
//     // 2. Test your work!
//     const current = response.body.current;
//     console.log(
//       `${current.weather_descriptions[0]}. It is currently ${current.temperature} degrees out. It feels like ${current.feelslike} degrees out.`
//     );
//   }
// });

// const forecast = (latitude, longitude, callback) => {
//   const url = `https://api.weatherstack.com/current?access_key=d79e90cb5e3a88949908e6c0b524281e&query=${latitude},${longitude}&units=f`;

//   request({ url: url, json: true }, (error, response) => {
//     if (error) {
//       callback("Unable to connect to weather service.", undefined);
//     } else if (response.body.error) {
//       callback("Unable to find location.", undefined);
//     } else {
//       callback(
//         undefined,
//         `${response.body.current.weather_descriptions[0]}. It is currently ${response.body.current.temperature} degrees out. It feels like ${response.body.current.feelslike} degrees out.`
//       );
//     }
//   });
// };

// Goal: Use both destructuring and property shorthand in weather app
// 1. Use destructuring in app.js, forecast.js, and geocode.js
// 2. Use property shorthand in forecast.js and geocode.js
// 3. Test your work and ensure app still works

const forecast = (latitude, longitude, callback) => {
  const url = `https://api.weatherstack.com/current?access_key=d79e90cb5e3a88949908e6c0b524281e&query=${latitude},${longitude}&units=f`;

  request({ url, json: true }, (error, { body }) => {
    if (error) {
      callback("Unable to connect to weather service.", undefined);
    } else if (body.error) {
      callback("Unable to find location.", undefined);
    } else {
      callback(
        undefined,
        `${body.current.weather_descriptions[0]}. It is currently ${body.current.temperature} degrees out. It feels like ${body.current.feelslike} degrees out.`
      );
    }
  });
};

module.exports = forecast;
