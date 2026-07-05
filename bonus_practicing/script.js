let users=[
  
  {
    name:"KRISHNA",
    pic:"https://i.pinimg.com/1200x/a7/67/b5/a767b5c1af3f44ca017492c14d3f6448.jpg",
    bio:"Karma hi pooja hai! Radhe Radhe!!",
  },
  {
    name:"CUTIE",
    pic:"https://i.pinimg.com/736x/96/e1/46/96e14662cbb39fa7516a912f4f1811de.jpg",
    bio:"Kya re mitarrr, ghoor kya raha hai, aaja snap dalu khane se phle tera",
  },
  {
    name:"Papi",
    pic:"https://i.pinimg.com/736x/6c/aa/f4/6caaf48fe403b383bccc89b2b75dcfe6.jpg",
    bio:"Mujhe kya mai to pavitra papi hu, tu bhi aa jao",
  },
  
  {
    name:"Rockey",
    pic:"https://i.pinimg.com/1200x/42/f0/c2/42f0c289b57756ce125cb244d99f6ce8.jpg",
    bio:"Kya karu yrr sabki aati nhi , aur meri jaati nhi...",

  },
  {
    name:"Chubbu",
    pic:"https://i.pinimg.com/736x/7c/d0/c0/7cd0c0fd86382a88e191bb9a925674a2.jpg",
    bio:"Khao pio aish karo mitrroooo....😉",
  },

{
    name:"Modi Paglu",
    pic:"https://i.pinimg.com/736x/d8/5b/f6/d85bf6054914ee11f1b7d498a490b80a.jpg",
    bio:"Modi hai to mumkin hai😎💕😘.. MITROOO...",
},
{
    name:"Jogendra Hijda",
    pic:"https://i.pinimg.com/736x/5b/77/9f/5b779fafe56d5c39aa79dfc33d023fef.jpg",
    bio:"You can call me anytime.. Love You All, MUUAAAHH💕❤"
}
]

function ShowUser(arr){
    arr.forEach(function(user) {
    const card = document.createElement("div");
card.classList.add("card");

// Image
const img = document.createElement("img");
img.src = user.pic;
img.alt = "Profile Image";
img.classList.add("bg-img");

// Blurred Layer
const blurredLayer = document.createElement("div");
blurredLayer.style.backgroundImage=`url(${user.pic})`;
blurredLayer.classList.add("blurred-layer");

// Content
const content = document.createElement("div");
content.classList.add("content");

// Heading
const heading = document.createElement("h3");
heading.textContent = user.name;

// Paragraph
const paragraph = document.createElement("p");
paragraph.textContent =user.bio;
  

// Assemble content
content.appendChild(heading);
content.appendChild(paragraph);

// Assemble card
card.appendChild(img);
card.appendChild(blurredLayer);
card.appendChild(content);

// Add card to body

document.querySelector(".cards").appendChild(card);
        
    });
}

ShowUser(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", function(){
   let newusers= users.filter((user)=>{
     return user.name.startsWith(inp.value);
      });

     document.querySelector(".cards").innerHTML="";
     ShowUser(newusers);
   
});
