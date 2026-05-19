let menus = document.querySelector(".menu-p");
let overlay = document.querySelector(".overlay");
let nav = document.querySelector("header");
let video = document.querySelector(".video-container");
let flag=1
menus.addEventListener("click",()=>{
    if(flag){
        overlay.style.top = "0%"
        overlay.style.transform = "rotate(5deg)"
        menus.textContent = "CLOSE" 
        nav.style.backgroundColor = "#FAFAFA"
        flag = 0
    }else{
        overlay.style.top = "-180%"
        overlay.style.transform = "rotate(0deg)"
        menus.textContent = "MENU"
        nav.style.backgroundColor = "#E4E4E4"
        flag = 1
    }  
})

document.addEventListener("mousemove", (e)=>{
    video.style.top = e.clientY + 'px';
    video.style.left = e.clientX + 'px';
    video.style.transform = "linear 1s"
    video.style.transform = "translate(10%,10%)"
});