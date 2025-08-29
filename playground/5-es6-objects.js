// Object Property Shorthand
const fname = "Marlette";
const userAge = 22;

const user = {
  fname, // shorthand syntax (create "fname" property on "user" which value comes from the value of the "fname" variable)
  userAge,
  location: "North Carolina", // if creating a propery which value comes from a variable w/ a different name, it must be listed out
};

console.log(user);

// Object Destructuring
const product = {
  label: "Red notebook",
  price: 3,
  stock: 201,
  salePrice: undefined,
};

// const label = product.label;
// const stock = product.stock;

// destructuring a standard object
// const { label, stock, rating } = product;
// const { label: productLabel, stock, rating = 5 } = product;
// // creating variable "productLabel" that gets its value from product's label property => this is particularly helpful if the property's name is already taken
// // `rating = 5` is setting up a default value since 'rating' is originally not a property of 'product'
// console.log(productLabel);
// console.log(stock);
// console.log(rating);

// destructuring for function arguments
const transaction = (type, { label, stock }) => {
  console.log(type, label, stock);
};

transaction("order", product);
