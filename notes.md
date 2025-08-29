# Section 6: Asynchronous Node.js

## Asynchronous Basics

- Non-blocking Program: Application is going to continue to be able to do otherr things while it's waiting for some long running I/O (Input/Output) process to complete
- Synchronous Program: One line runs after the next, regardless of how long each line takes to execute

## Call Stack, Callback Queue, and Event Loop

- Call Stack: Data structure provided by V8 JS engine that tracks the execution of the program by keeping of all of the functions currently running
- Node.js wraps the programm with an asynchronous function, often referred to as the main() function for the program--it's the first function pushed into the call stack
- Functions within a function is also added into the call stack
  - Example: When .forEach() is called inside a function, .forEach() will be added on top of the function calling it. The anonymous function running inside of .forEach() will then be added on top of that, and so on until the end of .forEach()
- Asychronous functions in Node.js uses the call stack, Node APIs, and the event loop
  - **QUESTION**: Are all asynchronous functions not part of JS, hence rely on APIs?
  - Example: setTimeout() is not part of JS and V8 has no implementation for it. Node.js creates an implementation of setTimeout using C++ and provides it to Node.js to use
  - setTimeout() registers an event w/ Node.js APIs (this is an event callback pair), where the event is how long setTimout is set to wait and the callback is the function to run--it will leave the call stack and go to Node APIs
  - While waiting for setTimeout() to happen, can do other stuff inside of the call stack
    - Since JS is a single threaded programming language where it can do one thing at a time, the call stack enforces that
  - Once the set time is done, the callback needs to be executed...
    - The callback is added to the callback queue
    - Callback Queue: Maintain a list of all of the callback functtions that are ready to be executed
    - Before it can be executed, it needs to be added to the call stack, where functions goes to run--this is where the event loop comes into play
    - Event loop looks at two things: Call stack and callback queue
      - If the callstack is empty, it's going to run items from the callback queue. It won't execute items in the callback queue otherwise, and has to wait for the call stack to be empty
  - NOTE: None of the asychronous callbacks are ever going to run before the main function is done
  - Even though JS, your code, is single threaded, Node.js doesn't have to be. It can use other threads in C++ behind the scenes to manage the events

## Making HTTP Requests

- HTTP requests is how applications are able to communicate w/ the outside world and is the core of building real world applications
- API Key: A randomly generated string used to authenticate when making requests to APIs
- Weather App Example:
  - http://api.weatherstack.com/current?access_key=d79e90cb5e3a88949908e6c0b524281e&query=37.8367,-122.4233
    - Base URL: http://api.weatherstack.com/
    - To access current data: current
    - To set up a query string: ?
    - Then, can set up as many key-value pairs as we need, such as API key and location. These are separated with an ampersand (&)
      - access_key=d79e90cb5e3a88949908e6c0b524281e => makes sure weatherstack knows who we are
      - query=37.8367,-122.4233 => allows us to fetch the weather for that specific location
      - units=f => changes units from default of Celcius to Fahrenheit (refer to weatherstack's documentation)
  - This would redirect to a JSON as a response
- Method to make HTTP requests: Use the core Node modules
  - Very low level, so it requires to write a lot of unnecessary code to get everything working together
  - There are npm modules that are essentially wrappers around that core module that makes it easier and streamlined to make HTTP requests
    - Will use 'postman-request' as per UDEMY and install it locally since want to require() and use inside the scripts
- Will use 'JSON Formatter' Chrome extention to view parsed formatted data easier

## Handling Errors

- When there's an invalid input (i.e. URL), the server for the API will respond w/ data that might be considered an error, but it's not going to populate an error object
  - Error objects are used for lower level OS, such as the lack of network or connection
  - If the server can't find the exact data you need, it's typically gonna come back on the response body

## The Callback Function

- Callback function is a function we provide as an argument to another function w/ the intention. of having it called later on
- NOTE: Everytime we use the callback pattern DOES NOT mean it's asynchronous (e.g., setTimeout uses the callback pattern and is asynchronous, and array methods like .forEach() and .filter() uses the callback pattern and are synchronous)
- When function is synchronous, able to use return to get value out of the function and to the point where the function is called
- When function is asynchronous, instead of returning a value, take a callback and call the callback with the value to send back when we have it. This simulates the same as the return statement

## Callback Chaining

- Callback Chaining: Chaining together multiple callbacks to do multiple things in a specific order

## ES6 Aside: Property Shorthand and Destructuring

- Object Property Shorthand: Allows us to add values onto an object w/ a shorthand syntax under certain conditions
- Object Destructuring: Makes it easier to extract object properties and their values into individual variables
  - Useful when you have an object that you're trying to access properties from
  - Can include properties that doesn't exist in the object at all, and by default, its value is undefined
    - Can assign a default value, however, this is only used if there's no property matching in the object
  - Can destructure an object and pass it as an argument (ex. `const transaction = (type, { label, stock }) => {}` where `product` is destructured to `{ label, stock }`)

## HTTP Requests w/o a Library

- Node has separate HTTP modules depending on the protocol we're using
  - In Request (npm library), it abstracts that behind the scenes which allows us to easily switch out the protocol we're using w/o needing to load in a completely separate library
- HTTP and HTTPS can both be used to create a new server AND make requests to an existing server
  - HTTP is for standard requests
  - HTTPS is for making a request to a secure server

---

## Additional Notes

### What is the difference between an asych function and .then() chain?

#### How does their syntax differ?

when making a request to an API (this is a promise) -> wait for this to finish so it returns a promise
have to wait (await keyword) for request to finish - making it asych can use await keyword => would return the response
if not asych, it'll only return a promise -> fetch makes a promise

---

# Section 7: Web Servers

- Express makes it easy to create web servers w/ Node. These servers allows us to serve up all of the web application's assets (e.g., HTML, CSS, client-side JS, JSON data)

## Hello Express!

- RECOMMENDED: Create a sub-directory (source or src) to house all of NodeJS scripts instead of having them in the project's roots
  - Allows you to be more organized as you create a complex directory structure that's gonna scale better as your application grows
- .get() lets us configure what the server should do when someone tries to get the resource at a specific URL. Arguments: 'route' (aka partial URL) and function that describes what we wanna do when someone visits the route
  - The function takes in...
    - req (request): Object containing information about the incoming request to the server
    - res (response): Contains methods that allow us to customize what we're gonna send back to the requester
  - Sets up our server to send a response when someone tries to get something at a specific route (e.g., app.com, app.com/help, app.com/about)
- res.send() allows us to send something back to the requester
  - Examples:
    - If someone's making a request from code using something like the NPM request library, they'll get the script back
    - If someone's making a request from the browser, that's what's going to display in the browser window
- .listen() starts up the server and it has it listen on a specific port
  - NOTE: It will only ever be used a single time in our application
- DISCLAIMER: The process of starting up a server isn't a asynchronous process, though it'll happen almost instantly
- A web server is never gonna stop unless it's explicitly told to stop because its job is to stay up and running, listening, and processing new incoming requests
  - Run CTRL + C to shut down the web server (and bring us back to the command prompt)

## Serving up HTML and JSON

- Express detects when we provide an object, it'll automatically stringify the JSON and send it to the requester (ex. res.send(
  {
  name: "Marlette",
  age: 22,
  }))

## Serving up Static Assets

- RECOMMENDED: Create a sub-directory (public) that'll house the files that's gonna be served up as part of the express server
- HTML/CSS LINKING TO REMEMBER:
  - <link rel="stylesheet" href="./css/styles.css" /> => relative path to the stylesheet
  - <link rel="stylesheet" href="/css/styles.css" /> => absolute path to the stylesheet
  - '/' before 'css' brings you to the root of your hard drive, however file is being accessed in the browser so it's relative to the web server root (in this case, the public folder)
- Node provides two variables that allows us get the path to the src folder and to the app.js script (which can't be a relative path):
  1. `__dirname`: Contains the path to the directory the current script lives in
  2. `__filename`: Contains the path to the script
  - These values are provided by the wrapper function (as seen in the developer tool)
- Path: Core Node module that provides utilities for working w/ path through a cross OS compatible way
- RECOMMENDED: Typically require() core modules before require() NPM modules to stay organized, but is not necessary

## Serving up CSS, JS, Images, and More

- NOTE: CSS, JS, Images, and other static assets are contained in the public directory (REMEMBER: public directory is what's being served by the server we're hosting in src/app.js)
  - Static assets mean that the asset doesn't change (i.e., refreshing the page wouldn't change the assets)

## Dynamic Pages w/ Templating

- Template Engine: Used to render dynamic webpages
  - Using Handlebars npm library through Express by using HBS (short for Handlebars) npm library to integrate them
- Handlebars allows us to...
  1. Render dynamic documents as opposed to static ones
  2. Easily create code that we can reuse across pages (e.g., header and footer markups that will be cohesive across all pages)
- How to set up Handlebars:
  1. In the terminal, run `npm i hbs` (npm library that integrates Handlebars and Express)
  2. Add `app.set('view engine', 'hbs');` in src/app.js
  3. Instead of `res.send()`, must use `res.render()` to render views
     - `.render()` takes in two arguments:
       1. Name of the view we wanna see (.hbs file)
       2. Object that contains all of the values we want view to be able to access
- When working w/ Express, it expects all of your views (in this case, Handlebars templates) to live in a specific folder that's in the root of the project called views
  - index.hbs is a view that replaces the homepage, making it into a Handlebars template instead of a static document served from public folder
- .hbs is the Handlebars extension and has built-in support in VSCode
  - Handlebars file is HTML w/ additional features for injecting dynamic value
- To access the dynamic value from JS in HTML, wrap the value name with curly braces, i.e. `{{value}}`

## Customizing the Views Directory

- Folder name: 'views' is the default location that Express expects views to live in. It can be customized, but Express must be explicitly told where to look and it requires us to create brand new path

## Advanced Templating

- Partials: Allows to create a little template that's part of a bigger webpage to reuse across multiple pages in the website (w/o needing to copy markup between all pages)
- How to create partials?
  1. Load in hbs npm package w/ require()
  2. To render partials in .hbs file, {{>file-name}} (> means partial low)
     - Server will throw an ERROR because nodemon is only monitoring file w/ JS extension (ex. app.js)--if the server doesn't restart when new templates are created, hbs and Express can't load those new templates in
     - Fix this by customizing nodemon command when nodemon restart when JS and hbs files change: `nodemon src/app.js -e`
       - -e (short for extensions): Allows us to provide after the space, a comma separated list of extensions that nodemon should watch

## 404 Pages

- How to set up 404 pages for unsupported routes:
  1. Set up route handler using app.get()
- Express provides `*` (wild card character) that we can use in URLs which means match any routes that hasn't been matched so far

---

## Additional Notes

- Change tab's icon: `<link rel="icon" href="img/image-file.png">` (.png is can be any image file extension)

---

# Section 8: Accessing API from Browser

## The Query String

- Query String: Provided by the browser as part of the URL and is read by the server to get user input
  - If wanted to implement a search feature, would use a query string
  - Provided at the end of the URL: starts off w/ a question mark, then key-value pairs to pass additional information to the server. If passing multiple key-value pairs, separate them using the ampersand (&)
    - Example: `localhost:3000/products?search=games` (a search query argument)
      - `?` starts the query string
      - `search=games` is a key-value pair that says to search for games in the JSON
- How does the server get the information in the query string?
  - The information is accessable inside the Express route handler, and lives in the request (req in app.js) object, that has a query property
  - Query property is also an object that contains all of the query string information
    - Query string provided along w/ the request has been parsed by Express and the data is made avaliable to us in this object
    - `req.query` also allows us to access additional values passed along w/ the request (e.g., `req.query.search` returns `games` in the example above)
- Express doesn't providde a way to force a query option to be provided, so would have use an if-statement to add conditional logic inside function argument of `app.get()`
  - REMEMBER: When trying to respond to request twice (`req.send()`), you'll get an error because HTTP requests have a single request that goes to the server and a single response that comes back
    - "Cannot set headers after they are sent to the client" means sending two responses back when you can only send one
    - Adding `return` keyword to one of those responses (typically the one handling errors like an missing query) stops the function execution, meaning the code below it doesn't run

## ES6 Aside: Default Function Parameters

- `undefined` is the default value for a function if no argument is passed
- We can set the default value of a parameter, and it could be anything (i.e., function, array, object, number, boolean, string)
- If a parameter is being destructured, but no argument is passed, there would be an error. Undefined can't be destructured, so to combat that: set the default value of the destructured object to {}

## Browser HTTP Requests w/ Fetch

- Fetch API: It's not part of JS and is a browser-based API. We can use it in all modern browsers, but isn't accessible in Node.js and is in client-side JS
- Calling fetch in client-side JS is gonna kick off an asychronous IO operation (like request() in Node.js), so we don't have access to the data right away
  - Instead, we provide a function as the second argument using .then() (NOTE: first argument is API URL) that'll run once the data is available
    - .then() method is part of the Promises API

## Creating a Search Form

- REMEMBER: `event.preventDefault()` prevents the form's default behavior of refreshing the browser at button's press

---

# Section 9: Application Deployment

- REMEMBER: Git put application under version control, which allows us to track changes to it over time
  - GitHub allows to back up source code and collaborate w/ others
  - Heroku deploys Node.js applications to a production server, making it accessible w/ a single URL
- Heroku Commands:
  - `heroku login`: Logs into Heroku to use it

## Joining Heroku and GitHub

## Version Control w/ Git

- Version Control: Allows to manage the version of applications over time
  - Useful in cases, like reverting back to a working application after deloping a new feature that had bugs

## Exploring Git

- Untracked Files
  - By default, Git doesn't track files added to application, have to run commands to tell Git to track specific files
- Unstaged Changes: Files that Git is already tracking and is changed by us
- Staged Changes: Files that we want to save. Once saved, are bundles up into a commit
  - Files go from Untracked Files to Staged Changes after running git add command
- Commit: Files tracked by Git
  - Files fo from Staged Changes to Commit after running git commit command
  - Each commit has a unique identifier

## Integrating Git

- Once Git is initialize, Git creates a new folder (.git). It's where Git stores everything that makes up the Git project
  - When we add new files andd create new commits, those files are going to end up getting stores in data structures inside of .git
  - .git is manages by Git through git commands
  - VSCode hides .git directory by default. If want to see:
    - Go to preferences -> settings -> Files: Exclude, alter `**/.git`
- Git Commands:
  - `git --version`
  - `git init`
  - `git status`: Prints current status of setup
  - `ls -a`: Allows us to see if the directory/project has the .git folder (i.e. git is initialized)
    - `-a` flag: Makes sure hidden files and folders show up
- NOTE! When using Git and npm, don't track the node_modules folder as it's a generated directory. REMEMBER: Can always recreated it by running `npm install`
  - Files and folders in it are already under version control by the project owners
- How to make Git ignore things from setup?
  - Create a new file in the repository route (aka project) named .gitignore
    - Name is important cause otherwiser, Git wouldn't be able to find it
  - In the file, list out the things we don't want Git to track
  - Those things will no longer appear under Untracked Files when running git status

## Setting Up SSH Keys

- SSH (Secure Shell): Allows us to securrely communicate w/ another machine--it is how we transfer code between our machine and other third party services' servers in a secure way
- SSH Key Pair: Set of two files used to facilitate secure communication
- `ls -a -l ~/.ssh`:
  - `-l` flag: Makes format easier to read
  - `~/.ssh`: Path to the folder we're trying to print its contents of
    - `~`: Shortcut for user directory
- How to create an SSH key?
  - Run `ssh-keygen -t rsa -b 4096 -C "emailaddress@gmail.com"` to generate an SSH key-pair
    - `-t`: Stands for type
    - `rsa`: RSA protocol
    - `-b 4096`: Stands for bits, and want to specify how many bits for the key to be secure. 4096 is the most common value
    - `-C "emailaddress@gmail.com"`: Comment for the key that's used as a label, and it's common to use your email address
  - Enter a file to store the key in. It'll tell you where to store it by default, which you can just do by hitting ENTER
  - Enter a passphrase. You can use the default of no passphrase by hitting ENTER
  - It'll generate two files: the first one is a secret file we're gonna keep on our machine and never share with anyone. The second one is a public file (ends with .pub) we're gonna share w/ third party services
  - Make sure the program is running: run `eval "$(ssh-agent -s)"`. This command is going to try to start up SSH agent
    - If it's already runing, it'll print the process ID
  - Register the file: run `ssh-add -K ~/.ssh/private-key-file`
    - `-K`: Make sure things get added correctly
      - DISCLAIMER: When running this, terminal told me that -K and -A flags are deprecated and have been replaced
        by the --apple-use-keychain and --apple-load-keychain
        flags, respectively

## Pushing Code to GitHub

- REMEMBER: Add SSH key to GitHub
- To make sure that GitHub has set up our key: run `ssh -T git@github.com`

## Deploying Node.js to Heroku

- To use Heroku:
  - Set up SSH key w/ Heroku: run `heroku keys:add` and then `Y`
  - Create Heroku application: run `heroku create unique-project-name`
    - Doing two things:
      1. Create new application on Heroku servers
      2. Spitting out two URLS
      - Location where we can view the application (live URL for the app)
      - URL for the Git repository, where we should be pushing the code we want to deploy
  - For Heroku to run application:
    - Specify in a script for Heroku to run app.js in the src directory
      - "scripts" object in package.json allows us to set up scripts and contains a test script by default
      - In the object, add key-value pair `"start": "node src/app.js"`
        - These aren't limited to Heroku, and can use the start script locally in our project to start up the application for ourself
        - To run that script locally: run `npm run start`
- DISCLAIMER: Heroku is no longer allowing free deployment
- `git remote`: View all of the configured remotes

## Avoiding Global Modules

- Add `"dev": "nodemon src/app.js -e js,hbs"` in package.json's script object so that we don't have to keep running the command in the terminal
  - Run `npm run dev` in the terminal for it to run
- If there's a command we're using often in a project, it's best to create a script that runs it so it's reusable and accessible to everyone
-

---

## Additional Notes

- To uninitialize git, run `rm -rf .git` in the project to remove .git folder
