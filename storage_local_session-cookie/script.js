function SetDarkOrLight(){
    if(window.matchMedia("(prefers-color-scheme: dark)").matches){
    document.body.classList.add("dark");
    document.body.classList.remove("light");
}
else{
    document.body.classList.add("light");
    document.body.classList.remove("dark");
}
}

SetDarkOrLight();

if(localStorage.getItem("theme")){
    document.body.classList.remove("dark");
  
    document.body.classList.add(localStorage.getItem("theme"));

}
else{
    SetDarkOrLight();
}


window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function(){
    if(!localStorage.getItem("theme")){
SetDarkOrLight();
    }
    
})


let btn = document.getElementById("toggleTheme");

btn.addEventListener("click", function(){
  if(document.body.classList.contains("dark")){
    document.body.classList.remove("dark");
    document.body.classList.add("light");
    localStorage.setItem("theme", "light");
  }
  else{
    document.body.classList.add("dark");
    document.body.classList.remove("light");
    localStorage.setItem("theme", "dark");
  }
})


