// ex2
function isAdult(number){
    if(number>=18){
      return('Adult') 
    }
else{
    return('Minor') 
}
}
console.log('Exercise 2 Result:', isAdult(21));

//ex 3
function isCharAVowel(vowel){
if (vowel=='a'||vowel=='e'||vowel=='i'||vowel=='o'||vowel=='u'){
    return true
}
    else{
        return false 
    }


}
// ex 4 

console.log('Exercise 3 Result:', isCharAVowel("a"));


function generateEmail(name,domain){

    return(`${name}@${domain}`)
    
}
// ex 5

console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));

function greetUser(name,time){
    return (`good ${time},${name}!`)

}

console.log('Exercise 5 Result:', greetUser("Sam", "morning"));

//ex 6

function maxOfThree(num1,num2,num3){
    if(num1 >num2 && num1>num3)
        return num1

    else if(num2>num1&& num2>num3){
        return num2
    }
       
else{


    return num3
}
}
console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

//ex 7

function calculateTip(bill,tip){
    return(bill%tip)

}
console.log('Exercise 7 Result:', calculateTip(50, 20));

//ex 8 

function convertTemperature(temp,scale){
    if(scale=="C"){
    return (temp *1.8+32)
    }
    else{
        return (temp-32)/1.8
    }
}
console.log('Exercise 8 Result:', convertTemperature(32, "C"));
// ex 9

function basicCalculator(num1,num2,r){
    if (r=="add")
    {
        return(num1+num2)
    }
    else if (r=="subtract"){
        return (num1-num2)

    }
    else if (r=="multiply"){
        return (num1*num2)
    }
    else{
        return(num1/num2)
    }
}
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));


// ex 10 

function calculateGrade(score){
    if(score>=90)
        return('A')
    else if (score>=80 &&score<=89)
    {return('B')}
    else if (score >= 70 && score <= 79)
    {
        return('c')
    }
    else if (score >= 60 && score <= 69)
    {
        return('D')
    }
    else if (score >= 0 && score <= 59){
        return('F')
    }
}
console.log('Exercise 10 Result:', calculateGrade(85));

// ex 11

function createUsername(first,last){

return(first.slice(0,3) +last.slice(0,3)+(first.length+last.length))

}
console.log('Exercise 11 Result:', createUsername("Samantha", "Green"));

//ex 12 

function numArgs(argus)
{
    return arguments.length

}
console.log('Exercise 12 Result:', numArgs(1, 2, 3, 4));
