let regExp = /^\d+$/;

function containsOnlyDigits(str){
    return regExp.test(str)
}
console.log(containsOnlyDigits("12345"))
console.log(containsOnlyDigits("12a45"))

let s = 0
let interval1 = setInterval(function(){
    console.log("прошла секунда")
    s++
    if(s == 10){
        clearInterval(interval1)
    }
},1000)

function count(){
    let i = 1
    let interval = setInterval(function(){
        console.log(i)
        i++
        if(i == 10){
            clearInterval(interval)
        }
    },1000)
}

count()

let start = document.getElementById("start")
let stop = document.getElementById("stop")
let reset = document.getElementById("reset")
let num = document.getElementById("num")

let n = 10
let timer = null
num.innerHTML = n

start.onclick = function(){
    clearInterval(timer)
    n = 10
    num.innerHTML = n
    timer = setInterval(function(){
        n--
        num.innerHTML = n
        if(n == 0){
            clearInterval(timer)
        }
    },1000)
}

stop.onclick = function(){
    clearInterval(timer)
}

reset.onclick = function(){
    clearInterval(timer)
    n = 10
    num.innerHTML = n
}

let btn = document.getElementById("btn")
let box = document.getElementById("box")

btn.onclick = function(){
    if(box.classList.contains("bg")){
        box.classList.remove("bg")
    }else{
        box.classList.add("bg")
    }
}
// ----------------------
let xhr = new XMLHttpRequest()
xhr.open("GET","./data.json")
xhr.onload = function(){
    console.log("json data")
    console.log(JSON.parse(xhr.response))
}
xhr.send()

