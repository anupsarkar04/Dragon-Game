// document.onkeydown=(e)=>{
//     console.log(e.keyCode)
//     if(e.keyCode==32){
//         let dino =document.querySelector('.dino')
//         dino.classList.add('animation')
//         setTimeout(()=>{
//             dino.classList.remove('animation')

//         },700)
//     }
//     if(e.keyCode==39){
//         let dino =document.querySelector('.dino')
//         dino.classList.add('animation')
//         let dinox=dx =parseInt(window.getComputedStyle(dino,null).getPropertyValue('left'));
//         dino.style.left=dinox +112+'px'
//     }
//     if(e.keyCode==37){
//         let dino =document.querySelector('.dino')
//         let dinox=dx =parseInt(window.getComputedStyle(dino,null).getPropertyValue('left'));
//         dino.style.left=(dinox - 112)+'px'
//     }
// }



// setInterval(()=>{
// let dino =document.querySelector('.dino')
// let gameover=document.querySelector('.gameOver')
// let obstacal=document.querySelector('.obsitcal')

// let dx =parseInt(window.getComputedStyle(dino,null).getPropertyValue('top'));
// let dy =parseInt(window.getComputedStyle(dino,null).getPropertyValue('left'));
// let ox =parseInt(window.getComputedStyle(obstacal,null).getPropertyValue('top'));
// let oy =parseInt(window.getComputedStyle(obstacal,null).getPropertyValue('left'));
// let offsetx=Math.abs(dx-ox)
// let offsety=Math.abs(dy-oy)
// console.log(offsetx,offsety);
// if(offsetx<93 && offsety<52){
//     gameover.style.visibility='visible'
//     obstacal.classList.remove('obsitcalaAni')
// }

// },100)

let anup ='I love you'
for(let i=0 ;i<100; i++){
    console.log("i Love you "+ i );

}