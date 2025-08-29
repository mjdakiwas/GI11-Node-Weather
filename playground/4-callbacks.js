// setTimeout(() => {
//   console.log("Two seconds are up");
// }, 2000);

// const names = ["Marlette", "Marian", "Michael", "Mark", "Martin"];
// const shortNames = names.filter((name) => {
//   // .filter() is using the callback pattern, but isn't asynchronous. It's not interacting w/ a native Node API, it's just standard JS code completely synchrronous
//   return name.length <= 4;
// });

// const geocode = (address, callback) => {
//   const data = {
//     latitude: 0,
//     longitude: 0,
//   };

//   return data;
// };

// // geocode2() function doesn't have a return statement, hence console logging undefined
// const geocodeAsync = (address, callback) => {
//   setTimeout(() => {
//     const data = {
//       latitude: 0,
//       longitude: 0,
//     };

//     callback(data);
//   });
// };
// // return pattern doesn't work when doing asynchronous things inside of functions, and that's where the callback pattern come into play

// // callback pattern
// geocodeAsync("Philadelphia", (data) => {
//   console.log(data);
// }); // since asynchronous, geocodeAsync() is not gonna have a direct return value

////////////////////

// Goal: Mess around with the callback pattern
// 1. Define an add function that accepts the correct arguments
// 2. Use setTimeout to simulate a 2 second delay
// 3. After 2 seconds are up, call the callback function with the sum
// 4. Test your work!

const add = (num1, num2, callback) => {
  setTimeout(() => {
    callback(num1 + num2);
  }, 2000);
};

add(1, 4, (sum) => {
  console.log(sum); // Should print: 5
});
