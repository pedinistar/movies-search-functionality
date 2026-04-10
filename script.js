let movies = [
  {
    name: "Spirited Away",
    img: "./public/images/spirited-away.jpg",
  },
  {
    name: "Grave of the Fireflies",
    img: "./public/images/grave-of-the-fireflies.jpg",
  },
  {
    name: "Turning Red",
    img: "./public/images/turningred.jpg",
  },
  {
    name: "We Bare Bears",
    img: "./public/images/webarebears.jpg",
  },
  {
    name: "Encanto",
    img: "./public/images/encanto.jpg",
  },
  {
    name: "Howl's Moving Castle",
    img: "./public/images/howl’s-moving-castle.jpg",
  },
  {
    name: "Kiki's Delivery Service",
    img: "./public/images/kiki's-delivery-service.jpg",
  },
  {
    name: "Luck",
    img: "./public/images/luck.jpg",
  },
  {
    name: "My Neighbour Totoro",
    img: "./public/images/my-neighbour-totoro.jpg",
  },
  {
    name: "Raya and the Last Dragon",
    img: "./public/images/raya-and-the-last-dragon.jpg",
  },
  {
    name: "Wish",
    img: "./public/images/wish.jpg",
  },
];

movies.map(function (movie) {
  let li = document.createElement("li");
  li.innerHTML = `
                    <div class="img-cont rounded-lg">
                        <img src="${movie.img}" alt="${movie.name}" />
                    </div>
                    <p class="text-center mt-2 w-32 break-words">${movie.name}</p>
  `;
  li.classList = "cursor-pointer";
  document.querySelector("ul").appendChild(li);
});

function searchMovie() {
  let userTextInput = document
    .querySelector("#userTextInput")
    .value.toLowerCase();

  let showResultsText = document.querySelector("#showResultsText");

  if (userTextInput) {
    showResultsText.classList.remove("hidden");
  } else {
    showResultsText.classList.add("hidden");
  }

  showResultsText.querySelector("span").innerHTML = userTextInput;

  //   Movie Search Logic
  let moviesList = document.querySelectorAll("li");

  let found = false;
  moviesList.forEach(function (movie) {
    if (movie.innerText.toLowerCase().includes(userTextInput)) {
      movie.style.display = "";
      found = true;
    } else {
      movie.style.display = "none";
    }
  });

  if (found) {
    document.querySelector("#noResultsFound").classList.add("hidden");
  } else {
    document.querySelector("#noResultsFound").classList.remove("hidden");
  }
}
