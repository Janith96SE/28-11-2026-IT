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

 
// let StudentList=[
// {
//     name:"Nimal Perera",
//     age:30,
//     city:"Colombo"
// },
// {
//     name:"Amal Fernando",
//     age:25,
//     city:"Galle"
// },
// {
//     name:"Anil Silva",
//     age:20,
//     city:"Kandy"
// }
// ]



// localStorage.setItem("StudentList",JSON.stringify(StudentList));

// // localStorage.removeItem("StudentListArray");

//  console.log (JSON.parse(localStorage.getItem("StudentList",)));

let customerList= JSON.parse(localStorage.getItem("CustomerList"))||[];

function btnAddCustomerOnAction(){

    let customer = {
        id: document.getElementById("txtID").value,
        name: document.getElementById("txtName").value,
        age: document.getElementById("txtAge").value,
        address: document.getElementById("txtAddress").value
    };

    customerList.push(customer);
    console.log(customerList);
    localStorage.setItem("CustomerList", JSON.stringify(customerList));
    alert("Customer added successfully!");
}

function btnSearchIdOnAction(){
    let Id=document.getElementById("txtID").value;

    let customer=customerList.find(Customer=>Customer.id===Id);

    if(customer){
        document.getElementById("txtName").value=customer.name;
        document.getElementById("txtAge").value=customer.age;
        document.getElementById("txtAddress").value=customer.address;
    }else{
        alert("Customer not found!");
    }

}

function btnDeleteIdOnAction(){
    let Id=document.getElementById("txtID").value;

    let customerIndex=customerList.findIndex(Customer=>Customer.id===Id);

    if(customerIndex!==-1){
        customerList.splice(customerIndex,1);
        localStorage.setItem("CustomerList", JSON.stringify(customerList));
        alert("Customer deleted successfully!");
    }else{
        alert("Customer not found!");
    }



}

function btnUpdateIdOnAction(){

    let Id=document.getElementById("txtID").value;

    let CustomerUpdate=customerList.find(Customer=>Customer.id===Id);

    if(CustomerUpdate){
        CustomerUpdate.name=document.getElementById("txtName").value;
        CustomerUpdate.age=document.getElementById("txtAge").value;
        CustomerUpdate.address=document.getElementById("txtAddress").value;

        localStorage.setItem("CustomerList", JSON.stringify(customerList));
        btnLoadTableOnAction()

    }else{
        alert("Customer not found!"); 
    }

}

function btnClearDataOnAction(){

    localStorage.clear();
    alert("All data has been cleared from local storage.");

}

function btnLoadTableOnAction(){

    let tblBody ="";

    customerList.forEach(customer =>{
        tblBody += `
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.age}</td>
            <td>${customer.address}</td>
        </tr>
        `;

    })

    document.getElementById("tblCustomer").innerHTML=tblBody;
    alert("Customer table loaded successfully!");

}

function tempBackupDataOnAction(){


}





   