import "./style.css";
import placeHOlderImg from "./img/placeholder.jpeg"
const img = document.querySelector("img");
fetch(
  "https://api.giphy.com/v1/gifs/translate?api_key=2iIybcTXv4PEefQQx9TUo3y4WHBdpNRW&s=cats"
)
  .then(function (response) {
    return response.json();
  })
  .then(function (response) {
    img.src = response.data.images.original.url;
  }).catch(err=>{
    console.log(err);
    img.src = placeHOlderImg;
  });
