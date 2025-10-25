function validation(e) {
console.log("e");

const name=document.getElementById("name").value;
const fathername=document.getElementById("fathername").value;
const postal=document.getElementById("postal").value;
const personal_adrs=document.getElementById("personal_adrs").value;
const City=document.getElementById("City").value;
const course=document.getElementById("course").value;
const district=document.getElementById("district").value;
const State=document.getElementById("State").value;
const pin=document.getElementById("pin").value;
const email=document.getElementById("email").value;
const date=document.getElementById("date").value;
const mobile=document.getElementById("mobile").value;
// const gender=document.getElementById("gender")
const gender = document.querySelector('input[name="gender"]:checked');





    const nameErr=document.getElementById("name-error");
    const fatherErr=document.getElementById("f_name-error");
    const postalErr=document.getElementById("p_address-error");
    const personalErr=document.getElementById("personal-error");
    const cityErr=document.getElementById("city-error");
    const courseErr=document.getElementById("course-error");
    const distErr=document.getElementById("district-error");
    const stateErr=document.getElementById("state-error");
    const pinErr=document.getElementById("pin-error");
    const emailErr=document.getElementById("email-error");
    const dateErr=document.getElementById("date-error");
    const phoneErr=document.getElementById("phone-error");
    const genderErr=document.getElementById("gender-error");

    nameErr.textContent =""
    fatherErr.textContent=""
    postalErr.textContent=""
    personalErr.textContent=""
    cityErr.textContent=""
    courseErr.textContent=""
    distErr.textContent=""
    stateErr.textContent=""
    pinErr.textContent=""
    emailErr.textContent=""
    dateErr.textContent=""
    phoneErr.textContent=""
    genderErr.textContent=""
    
// return false
    let valid=true;
    
if(name===""|| /\d/.test(name)){
    nameErr.textContent="Please enter your name properly!."
    valid=false
}
    
if(fathername===""|| /\d/.test(fathername)){
    fatherErr.textContent="Please enter your father name properly!."
    valid=false
}
    
if(postal===""){
    postalErr.textContent="Please enter postal address properly!."
    valid=false
}
    
if(personal_adrs===""){
    personalErr.textContent="Please enter personal address properly!."
    valid=false
}
if (!gender) {
    genderErr.textContent = "Please select your gender!";
    valid = false;
}
    
if(City===""){
    cityErr.textContent="Please your city properly!."
    valid=false
}
if(course===""){
    courseErr.textContent="Please enter your course properly!."
    valid=false
}
if(district===""){
    distErr.textContent="Please enter your district properly!."
    valid=false
}
if(State===""){
    stateErr.textContent="Please enter your state properly!."
    valid=false
}
if(pin===""|| pin.length<6){
    pinErr.textContent="Please enter your pincode properly!."
    valid=false
}
if(email===""|| !email.include("@")||!email.include(".")){
    emailErr.textContent="Please enter your email properly!."
    valid=false
}
if(date===""){
    dateErr.textContent="Please enter your DOB  properly!."
    valid=false
}
if(mobile===""||mobile.length<10){
    phoneErr.textContent="Please enter your mobile number properly!."
    valid=false
}



if(valid){

alert("successfully completed")
    return true
}else{
    // return false
}

}