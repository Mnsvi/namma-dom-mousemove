let menus = document.querySelector(".menu-p");
let overlay = document.querySelector(".overlay");
let overlayContainer = document.querySelector(".overlay-container");
let overlayTextContainer = document.querySelector(".text-container");
let nav = document.querySelector("header");
// let video = document.querySelector(".video-container");
// let pointer = document.querySelector(".ball-pointer");
let darkmode = document.querySelector(".dark-mode");
let box = document.querySelectorAll(".box");
let flag1 = 1
let flag=1
let hover1 = document.querySelector(".page3 h1 hover1");
let hover1Images = document.querySelectorAll(".page3 hover1 img");
let hover2 = document.querySelector(".page3 h1 hover2");
let hover2Images = document.querySelectorAll(".page3 hover2 img");
let index = 0;
let interval;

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
box.forEach(e => {
    e.addEventListener("mouseenter", ()=>{
        e.style.backdropFilter = "blur(10px)"
    })
});

hover1.addEventListener("mouseenter",()=>{
    setInterval(() => {
        hover1Images.forEach((e) => {
            e.style.opacity = 0
        });
        hover1Images.style.opacity = 1;
        index++;
    }, 500);
})