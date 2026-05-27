


console.log(6 / 0)
console.log(-6 / 0)
console.log(100 / Infinity)
console.log(100 / -Infinity)

console.log(typeof(Infinity))

console.log(Number.MAX_VALUE)
console.log(Number("Infinity"))


const array = [3, 8, 9, 5, 2, 1]
//Legnagyobb érték
const n = array.length
var max = array[0]
for(let i=0; i<n; i++) {
    if(array[i] > max) {
        max = array[i]
    } 
}
console.log("Max:", max)


//Legkisebb érték
var min = array[0]
for(let i=0; i<n; i++) {
    if(array[i] < min) {
        min = array[i]
    } 
}
console.log("Min:", min)