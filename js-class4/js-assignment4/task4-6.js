let sum="*";
for (let i=1;i<=5;i++) {
    let num=" ";
    for(let j=0; j<=5-i; j++) {
        num+=1;
    }
    console.log(num+sum+num)
    sum+="*"+"*"
}
/* 11111* 11111
   1111*** 1111
   111***** 111
   11******* 11
   1********* 1
*/