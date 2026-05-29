const API_KEY = "15a0330dd281f8e63228f7db848eb59e";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w500";

/* DOM */
const trendingContainer = document.getElementById("trendingContainer");
const topRatedContainer = document.getElementById("topRatedContainer");
const favoritesContainer = document.getElementById("favoritesContainer");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

/* FETCH */
async function fetchMovies(url, container){
  const res = await fetch(url);
  const data = await res.json();
  showMovies(data.results, container);
}

/* SHOW MOVIES (NETFLIX STYLE) */
function showMovies(movies, container){

  container.innerHTML = "";

  movies.forEach(movie => {

    const poster = movie.poster_path
      ? IMG + movie.poster_path
      : "https://via.placeholder.com/500x750?text=No+Image";

    const div = document.createElement("div");
    div.classList.add("movie-card");

    div.innerHTML = `
      <div class="poster-wrapper">
        <img src="${poster}" loading="lazy"
          onload="this.classList.add('loaded')" />
        <div class="loading-skeleton"></div>
      </div>
      <h4>${movie.title}</h4>
    `;

    div.onclick = () => openMovie(movie);

    container.appendChild(div);
  });
}

/* MODAL */
function openMovie(movie){

  modal.style.display = "block";

  modalBody.innerHTML = `
    <h2>${movie.title}</h2>
    <p>${movie.overview}</p>

    <button onclick="window.open('https://www.youtube.com/results?search_query=${movie.title}+trailer')">
      ▶ Watch Trailer
    </button>

    <button onclick="addFav(${movie.id})">
      ❤️ Favorite
    </button>
  `;
}

/* FAVORITES */
function addFav(id){

  let fav = JSON.parse(localStorage.getItem("fav")) || [];

  if(!fav.includes(id)){
    fav.push(id);
    localStorage.setItem("fav", JSON.stringify(fav));
    alert("Added to Favorites ❤️");
  }
}

/* SEARCH */
searchBtn.onclick = () => {
  const q = searchInput.value;

  fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${q}`)
    .then(res => res.json())
    .then(data => showMovies(data.results, trendingContainer));
};

/* CLOSE */
closeModal.onclick = () => {
  modal.style.display = "none";
};

/* LOAD INITIAL DATA */
fetchMovies(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`, trendingContainer);
fetchMovies(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`, topRatedContainer);