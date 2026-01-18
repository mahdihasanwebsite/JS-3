//! switch case break defult

// let skil = 'Web Developer'

// switch(skil.toLowerCase()){
//         case 'Ux Ui' :
//           console.log('Ux Ui');
//         break

//         case 'Editing' :
//             console.log('manyhest');
//             break
        
//         case 'digital marketing':
//             console.log('digital');
//             break

//         case 'mar':
//             console.log('mar hobe');
//             break

//         case 'web developer' :
//            console.log('Çongratulation');
//                break

//            default:
//                console.log('holo na to');
                
// }


//! function

// function mehedi(a,b){
//     console.log(a+b);  
// }

// mehedi(10,20)

// const dekhaw = () => {
//     console.log('tomake chay ami bare bar');   
// }
// dekhaw()

// function show(){
//     console.log('mehedi');
    
// }
// show()

//! IIFE => imediet invohed function expression

// (()=>{
// console.log('khela ki hobe');

// })()

//! arrow function

// const show = (khela,hobe) => {
//     console.log(khela == hobe);
// }

// show()

//! function calling others function

// function show(ami) {
// console.log('mehedi ' + ami);

// }

// function dekhaw(tumi){
// console.log(show(tumi));

// }

// dekhaw('khela ki hobe')


// function aaa(a,b){
//     if(a > b){
//         console.log('Congratulation');
        
//     }

//     else {
//         console.log('fail');
        
//     }

// }

// aaa(10,60)


//! Array

// let num = [
//     ['mehedi',25.93,],
//     [60, 'hasan', 40],
//     [90,80,10],
// ]

// console.log(num[2][2]);

//! method / function  ay 2 ta aki

//! push 
//? mane holo array er laste value add kore

// let num = [2,5,6,]
// num.push(50,)
// console.log(num);

//! pop 
//? ata value er laste remove kore

// let num = [32,58,41,23]
// num.pop()

// console.log(num);

//! unshift 
//? ata value er surute value add kore

// let num = [21,52,82,96,42,];
// num.unshift(20000);
// console.log(num);

//!shift
//? ata value er surute value remove kore

// let num = [22,63,8,47,56,93,];
// num.shift()
// console.log(num);

//! slice
//? akhane koto theke suru korbo r koto porjonto rakbo seta bole dewa jay

// let num = [65,12,4,5,85];
// let khela= num.slice(1,4)
// console.log(khela);

//! splice 
//? akhane value add kora jay remove kora jay r seta remove kore add o kora jay sekhane >ata onek dorkar<

// let num = [50,75,85,96,4,];
// num.splice(2,2,9999 )
// console.log(num);


//! concat 
//? akhane onek gulo array ak sathe jora lagano jabe 

// let num = [52,8,52,44,]
// let num2 = [54,85,588,774,]
// let num3 = [5,8,5,4,]

// let result = num.concat(num2).concat(num3)
// console.log(result);

