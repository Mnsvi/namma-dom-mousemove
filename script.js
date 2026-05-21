let menus = document.querySelector(".menu-p");
let overlay = document.querySelector(".overlay");
let overlayContainer = document.querySelector(".overlay-container");
let overlayTextContainer = document.querySelector(".text-container");
let nav = document.querySelector("header");
let video = document.querySelector(".video-container");
let pointer = document.querySelector(".ball-pointer");
let darkmode = document.querySelector(".dark-mode");
let box = document.querySelectorAll(".box");
let flag1 = 1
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
    pointer.style.top = e.clientY + 'px';
    pointer.style.left = e.clientX + 'px';
    pointer.style.transform = "linear 0.5s"
    pointer.style.transform = "translate(70%,70%)"

});

// darkmode.addEventListener("click", ()=>{
//     if (flag1){
//         overlayContainer.style.backgroundColor = "#111111"
//         overlayTextContainer.style.color = "white"
//         nav.style.backgroundColor = "#111111"
//         nav.style.color = "white"
//         darkmode.textContent = "LIGHT MODE"
//         flag1= 0;
//     }else{
//         overlayContainer.style.backgroundColor = "#E4E4E4"
//         overlayTextContainer.style.color = "black"
//         nav.style.backgroundColor = "#E4E4E4"
//         nav.style.color = "black"
//         darkmode.textContent = "DARK MODE"
//         flag1 = 1;
//     }
// })
box.forEach(e => {
    e.addEventListener("mouseenter", ()=>{
        e.style.backdropFilter = "blur(10px)"
    })
});