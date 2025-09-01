let colors = Array(7);
let colorsHello = colors.fill("Hello");
console.log(colorsHello);
let colorsHello2 = colorsHello.fill("pink", 1, 7);
console.log(colorsHello2);

let newArr = Array(5);
for (let i = 0; i < newArr.length; i++){
    newArr[i] = i
    *10;
}
console.log(newArr);
