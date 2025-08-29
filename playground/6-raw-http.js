// HTTP Requests w/o a Library
const https = require("https");
const url = `https://api.weatherstack.com/current?access_key=d79e90cb5e3a88949908e6c0b524281e&query=40,-75&units=f`;

// stores the request
const request = https.request(url, (response) => {
  // we don't have access to the complete response body, so we have to grab individual chunks that come through because HTTP data could be streamed in multiple parts

  let data = "";

  response.on("data", (chunk) => {
    // chunk is a buffer
    data += chunk.toString();
  });
  // allows to register a handler: event name represented as a string and callback that fires when new data comes in (access to the data commonly called chunk: a chunk of the response--depending on how the server was set up, it could contain a chunk of the response or the entire thing)

  response.on("end", () => {
    // when this runs, we know we're done
    const body = JSON.parse(data);
    console.log(body);
  });
});

// error handling
// listens for error
request.on("error", (error) => {
  console.log("An error", error);
});

request.end(); // ends the request
