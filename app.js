// These are the student name

var stdnames = ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
console.log(stdnames)


// Search students name here

var search =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
console.log(search[5])


// you can add student from here
// add top
var add =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
add.unshift("Sajid")
console.log(add)
// add bottom
var add =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
add.push("Amir")
console.log(add)


// you can remove student from here

var remove =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
remove.shift()
console.log(remove)
// add bottom
var remove =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
remove.pop()
console.log(remove)


// you can count student from here

var stdcount =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
console.log("Total students are",stdcount.length)


// this is uppercase

var uppercase =  ["Ali", "Sajid", "Majid", "Amir", "Nouman", "Kamran"]
var finalarray = []
for (var i = 0; i <uppercase.length; i++) {
    var cased = uppercase[i].toUpperCase()
    finalarray.push(cased)
}
console.log(finalarray)



