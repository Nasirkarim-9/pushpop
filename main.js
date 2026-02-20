var user=["welcome" , "to", "Balochistan "];

 var userName = prompt(" Enter your name:")
 var userCity = prompt(" enter your city name :")
 var userAge = prompt(" Enter your age:")

 user.push(userName);
 user.push("From");
 user.push(userCity);
 user.push("Age");
 user.pop(userAge);


 alert(user.join (" "))
var student = ["nasir", "basheer", "yasin"]
student.splice (2,3 , "Arshad")