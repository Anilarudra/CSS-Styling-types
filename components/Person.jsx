import T20WC26 from '/T20WC26.jpg'
const place = "Bangalore";


function Person(){

   const person ={
    Name : "Anil",
    Email : "anilarudra7@gmail.com",
    marks : [40, 60, 70],
    
   }

   const price = 60;
   const quantity = 5;
    return(
        <>
         
         <h1> Name : {person.Name}</h1>
         <h1> I am from {place}</h1>
         <h1 > Email : {person.Email}</h1>
         <h1>Total Marks : {person.marks[0] + person.marks[1] + person.marks[2]}</h1>
         <h2>Result : {person.marks[0] > 50 && person.marks[1] > 50 && person.marks[2] > 50 ?  "Pass" : "Fail"}
            </h2>
         <h3> Total Price :  Price ({price} ) * Quantity ({quantity}) == {price * quantity}</h3>
         {/* <h1>My age is {var age2 = 21}</h1> */}
         <img style={{ height:400,width:600 }}src={T20WC26} alt="" />

        </>

    )
}
export default Person