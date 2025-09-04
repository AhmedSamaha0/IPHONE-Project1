let liImg = document.querySelectorAll(".select ul li img"); 
liImg.forEach(el => {
    el.onclick = function(){
        liImg.forEach(el => el.classList.remove("active"));
        el.classList.add("active");
        document.querySelector(".main img").setAttribute("src", el.getAttribute("src"));
        document.body.style.backgroundColor = `#${el.getAttribute("color-costum")}`;   
    }
})