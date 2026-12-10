// console.log("Hello, World!");
// console.log("This is a sample JavaScript file.");


// localStorage.setItem("username", "JohnDoe");
// localStorage.setItem("email", "johnDoe@gmail.com");
// localStorage.setItem("age", "30");
// localStorage.setItem("city", "New York");

// localStorage.clear();


// localStorage.setItem("username", "JohnDoe");
// localStorage.setItem("email", "johnDoe@gmail.com");
// localStorage.setItem("age", "30");
// localStorage.setItem("city", "New York");

// localStorage.removeItem("age");
// localStorage.removeItem("city");


// localStorage.setItem("username", "JohnDoe");
// localStorage.setItem("email", "johnDoe@gmail.com");
// localStorage.setItem("age", "30");
// localStorage.setItem("city", "New York");

// localStorage.getItem("username");
// localStorage.getItem("age");

// console.log(localStorage.getItem("username"));
// console.log(localStorage.getItem("age"));

// console.log(typeof localStorage.getItem("username"));
// console.log(typeof localStorage.getItem("age"));

//  localStorage.clear();


// ------------SET OBJECT IN LOCAL STORAGE-----

// const customer ={
//     name: "Kamal Hossain",
//     email: "kamalHossain@gmail.com",
//     age: "25",
//     city: "India"
// }

// localStorage.setItem("customer1",customer)
// console.log(localStorage.getItem("customer"));

// console.log(customer);
// console.log(typeof customer);

// localStorage.clear();

// let custString = JSON.stringify(customer);
// console.log(custString);
// console.log(typeof custString); 

// localStorage.setItem("customer1",custString)

// localStorage.setItem("cust",JSON.stringify(customer));


// console.log(JSON.parse(localStorage.getItem("customer1")));
// console.log(JSON.parse(localStorage.getItem("cust")));

 
let StudentList=[
{
    name:"Nimal Perera",
    age:30,
    city:"Colombo"
},
{
    name:"Amal Fernando",
    age:25,
    city:"Galle"
},
{
    name:"Anil Silva",
    age:20,
    city:"Kandy"
}
]



localStorage.setItem("StudentList",JSON.stringify(StudentList));

// localStorage.removeItem("StudentListArray");

 console.log (JSON.parse(localStorage.getItem("StudentList",)));


   