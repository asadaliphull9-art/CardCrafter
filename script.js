let form = document.querySelector("form");
let name = document.querySelector("#name");
let role= document.querySelector("#role");
let bio= document.querySelector("#bio");
let photo= document.querySelector("#photo");
let users = document.querySelector(".users");
let cards = []
const userManeger = {
    users : [],
    init : function(){
        form.addEventListener("submit", this.submitForm.bind(this));
    },
    submitForm : function (e) {
      e.preventDefault()
      this.addUser();
      this.renderUi();
      form.reset();
    },
    addUser : function(){
        this.users.push({
            name : name.value,
            role : role.value,
            bio : bio.value,
        photo : photo.value,
    });
},
renderUi : function(){
    users.innerHTML = "";
    cards = [];
    this.users.forEach( showuser);
    this.removeUser();
},
removeUser : function(){
    cardindex( (getindex)=>{
        this.users.splice(getindex, 1)
        this.renderUi();
    })
},
}; 
userManeger.init();
function showuser(user){
    // Create main card
    const userCard = document.createElement("div");
    userCard.className = "user-card";
    
    // Create image
    const userImage = document.createElement("img");
userImage.className = "user-image";
userImage.src = user.photo;
userImage.alt = "User Photo";

// Create name
const userName = document.createElement("h2");
userName.className = "user-name";
userName.textContent = user.name;

// Create role
const userRole = document.createElement("p");
userRole.className = "user-role";
userRole.textContent = user.role ;

// Create bio
const userBio = document.createElement("p");
userBio.className = "user-bio";
userBio.textContent = user.bio ;

// Append elements to card
userCard.appendChild(userImage);
userCard.appendChild(userName);
userCard.appendChild(userRole);
userCard.appendChild(userBio);

// Append card to the body (or another container)
users.appendChild(userCard);
cards.push(userCard);
};

function cardindex(get) {
        cards.forEach( (card)=>{
        card.addEventListener( "click", function(){
            let index = cards.indexOf(this);
            get(index)
        })
});
}