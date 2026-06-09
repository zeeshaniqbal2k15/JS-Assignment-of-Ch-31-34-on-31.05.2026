// 1. Write a program that displays current date and time in
// your browser.

// var date= new Date()
// document.write(date)


// 2. Write a program that alerts the current month in words.
// For example December.

// var date= new Date()
// document.write("<br/> Current Month is : " + date.toString().slice(3,7))


// 3. Write a program that alerts the first 3 letters of the current
// day, for example if today is Sunday then alert will show
// Sun.

// var date= new Date()
// document.write("<br/>Today is " + date.toString().slice(0,3))



// 4. Write a program that displays a message “It’s Fun day” if
// its Saturday or Sunday today.

// var today = new Date().toString().slice(0,3)

// if (today === 0 || today === 6) {
//     console.log("It's Fun day");
// }
// else{
//     document.write("Today is "+today)
// }

// 5. Write a program that shows the message “First fifteen
// days of the month” if the date is less than 16th of the month
// else shows “Last days of the month”.

// var date = new Date()
// var today = date.getDate()
// if (today <= 15) {
//     document.write(date+"<br/>First fifteen days of the month");
// }
// else {
//     document.write(date+"<br/>Last days of the month");
// }

// 6. Write a program that determines the minutes since
// midnight, Jan. 1, 1970 and assigns it to a variable that
// hasn't been declared beforehand. Use any variable you like
// to represent the Date object.

// var current = new Date()
// var pastDate =new Date("1 Jan 1970")
// var difference = current -pastDate
// var milliSec =Math.floor(difference/(1000))
// var minutes =Math.floor(difference/(1000*60))
// document.write("Current Date: "+current)
// document.write("<br/>Elapsed milliseconds since January 1st, 1970 : "+milliSec)
// document.write("<br/>Elapsed minutes since January 1st, 1970 : "+minutes)


// 7. Write a program that tests whether it's before noon and alert “Its AM” else “its PM”.

// var date = new Date()
// var time = new Date().getHours();

// if (time < 12) {
//     document.write(date+"<br/>It's AM");
// } 
// else {
//     document.write(date+"<br/>It's PM");
// }


// 8. Write a program that creates a Date object for the last day
// of the last month of 2020 and assigns it to variable named
// laterDate.

// var date = new Date("31 May 2026")
// document.write("Later Date : "+date)


// 9. Create a date object of the starting date of this Ramadan
// and alert the number of days past since 1st Ramadan?
// Note: 1st Ramadan was on June 18, 2015

// var date =new Date()
// var userInput= new Date("18 June 2015")  
// var difference = date -userInput
// var days =Math.floor(difference/(1000*60*60*24))
// document.write(days+" days have passed since 1st Ramadan, 2015")


// 10. Write a program that displays in your browser the
// seconds that elapsed between the reference date and the
// beginning of 2015.

// var January =new Date("1 January 2015")
// var December= new Date("5 December 2015")  
// var difference = December - January
// var  seconds=Math.floor(difference/(1000*60))
// document.write("On reference date "+December+", "+difference+" seconds had passed since bignning of 2015")


// 11. Create a Date object for the current date and time.
// Extract the hours, reset the date object an hour ahead and
// finally display the date object in your browser.

var date = new Date()
document.write(date+"<br/>")
date.setHours(date.getHours()-1)
document.write(date)



// 12. Write a program that creates a date object and show the
// date in an alert box that is reset to 100 years back?

// var date =new Date()
// var pastDate= new Date("4 June 1926")  
// document.write("Current date is : "+date)
// document.write("<br/>100 years back it was "+pastDate)


// 13. Write a program to ask the user about his age. Calculate
// and show his birth year in your browser.

// var age = prompt("Please enter your age:");
// age = parseInt(age);
// var currentYear = new Date().getFullYear();
// var birthYear = currentYear - age;

// document.write("Your age is "+age)
// document.write("<br/>Your birth year is "+birthYear)
