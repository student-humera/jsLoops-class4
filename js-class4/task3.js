//Task3
//Predict the output and explain the reasoning:
for(let i=0; i<5; i++) {
    const name = "Sindhura"//declaring a variable ass name using const.
    console.log(i);// its the loop prints i as= 0,1,2,3,4
}

console.log(i); 
//let has block scope. That means i only exists inside the { } of the for loopOutside the loop, i does not exist anymoreSo JS throws ReferenceError: i is not defined
// Variables declared with let or const inside a block { } can't be used outside that block. If you used var i = 0 instead, the last line would print 5 because var is function-scoped, not block-scoped.