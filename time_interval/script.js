let count =0;
let progress = document.querySelector(".progress");
let download_icon = document.querySelector(".download-icon");

let intv= setInterval(function(){
    if(count<=99){
    count++;
    progress.style.width= `${count}%`;
    download_icon.textContent = `${count}%`;
    }
    else{
        document.querySelector("p").textContent="Downloaded.";
        clearInterval(intv);
    }
},30);
