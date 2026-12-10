console.log("Hello, World!");
console.log("This is a sample JavaScript file.");


localStorage.setItem("username", "JohnDoe");
localStorage.setItem("email", "johnDoe@gmail.com");
localStorage.setItem("age", "30");
localStorage.setItem("city", "New York");

localStorage.clear();


localStorage.setItem("username", "JohnDoe");
localStorage.setItem("email", "johnDoe@gmail.com");
localStorage.setItem("age", "30");
localStorage.setItem("city", "New York");

localStorage.removeItem("age");
localStorage.removeItem("city");


localStorage.setItem("username", "JohnDoe");
localStorage.setItem("email", "johnDoe@gmail.com");
localStorage.setItem("age", "30");
localStorage.setItem("city", "New York");

localStorage.getItem("username");
localStorage.getItem("age");

console.log(localStorage.getItem("username"));
console.log(localStorage.getItem("age"));

console.log(typeof localStorage.getItem("username"));
console.log(typeof localStorage.getItem("age"));