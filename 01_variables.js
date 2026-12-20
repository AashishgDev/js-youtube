const accountId = 12345
let accountEmail ="aashish@gmail.com"
var accountName = "mraashish"       //
accontCity = "vaishali"
let accountState;

// accountId = 2;    // not allowed

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

console.log(accountId)

console.table([accountId,accountEmail,accountName,accountState])

// console.log(accountCity)    // this accountCity have not define variable type   ,so this line give error 