const form = document.querySelector("form");

const nameInput = document.getElementById("name");
const roleInput = document.getElementById("role");
const bioInput = document.getElementById("bio");
const photoInput = document.getElementById("photo");

const usersContainer = document.querySelector(".users");

const userManager = {
  users: JSON.parse(localStorage.getItem("users")) || [],

  init() {
    this.renderUI();
    form.addEventListener("submit", this.submitForm.bind(this));
    usersContainer.addEventListener("click", this.removeUser.bind(this));
  },

  submitForm(e) {
    e.preventDefault();

    this.addUser();
    this.renderUI();
    form.reset();
  },

  addUser() {
    this.users.push({
      name: nameInput.value.trim(),
      role: roleInput.value.trim(),
      bio: bioInput.value.trim(),
      photo: photoInput.value.trim(),
    });
    localStorage.setItem("users", JSON.stringify(this.users));
  },

  renderUI() {
    usersContainer.innerHTML = "";

    const fragment = document.createDocumentFragment();

    this.users.forEach((user, index) => {
      const card = document.createElement("div");
      card.className = "user-card";
      card.dataset.index = index;

      const image = document.createElement("img");
      image.className = "user-image";
      image.src = user.photo;
      image.alt = user.name;

      const name = document.createElement("h2");
      name.className = "user-name";
      name.textContent = user.name;

      const role = document.createElement("p");
      role.className = "user-role";
      role.textContent = user.role;

      const bio = document.createElement("p");
      bio.className = "user-bio";
      bio.textContent = user.bio;

      card.append(image, name, role, bio);
      fragment.appendChild(card);
    });

    usersContainer.appendChild(fragment);
  },

  removeUser(e) {
    const card = e.target.closest(".user-card");

    if (!card) return;

    const index = Number(card.dataset.index);

    this.users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(this.users));
    this.renderUI();
  },
};

userManager.init();
