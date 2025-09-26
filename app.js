const container=document.querySelector(".container")
const background=document.querySelector(".background")
const rgb=document.querySelector("h1")
const btn=document.querySelector("button")

btn.addEventListener("click",function(){
    let red=Math.floor(Math.random()*255)
    let green=Math.floor(Math.random()*255)
    let blue=Math.floor(Math.random()*255)
    background.style.backgroundColor=`rgb(${red},${green},${blue})`
    rgb.innerHTML=`rgb(${red},${green},${blue})`

})