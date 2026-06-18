let sum="*";
for (let i=1;i<=5;i++) {
    let num=" ";
    for(let j=0; j<=5-i; j++) {
        num+=" ";
    }
    console.log(num+sum)
    sum+="*"+"*"
}
/*     *
     ***
    *****
   *******
  *********
*/