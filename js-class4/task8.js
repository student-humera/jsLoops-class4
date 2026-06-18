/*Task8
//Write a Javascript program to print the below pattern :
****
****
****
****/
// 4 rows, 4 stars each
for (let i = 1; i <= 4; i++) { // 4 rows
    let row = "";
    for (let j = 1; j <= 4; j++) { // 4 stars per row
        row += "*";
    }
    console.log(row);
}
