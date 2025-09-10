import "./style.css";
import placeholderImg from "./img/placeholder.jpeg";
import notFoundImg from "./img/notfound.png"

const img = document.querySelector("img");
img.src = placeholderImg;

function addGif(gifName) {
  fetch(
    `https://api.giphy.com/v1/gifs/translate?api_key=2iIybcTXv4PEefQQx9TUo3y4WHBdpNRW&s=${encodeURIComponent(gifName)}`
  )
    .then((response) => response.json())
    .then((response) => {
      console.log(response.data.images.original.url);
      img.src = response.data.images.original.url;
    })
    .catch((err) => {
      console.log(err);
      img.src = notFoundImg;
    });
}

document.querySelector(".search").addEventListener("click", () => {
  const searchTxt = document.querySelector("#search-gif").value;
  console.log(searchTxt);
  addGif(searchTxt);
});
