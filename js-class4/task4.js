//Task4
//Predict the output and explain what changes from previous problem:
for(var i=0; i<5; i++) {
    console.log(i);// prints 0,1,2,3,4
}

console.log(i);//prints 5
 //used var i = 0 instead, the last line would print 5 because var is function-scoped, not block-scoped. But let is safer and block-scoped.