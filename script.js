// var text =  document.getElementById("text").innerHTML = "Yai text dom se araha hai"
// console.log(text)

var btn = document.getElementById("btn")

btn.addEventListener("click",function(){
    document.getElementById("text").innerHTML = "Javascript ka jaadu"
    document.body.style.background = "green"   
})
