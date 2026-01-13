import { getImagesApi } from "./api/fetchPixabayApi";

const gallery = document.querySelector(".gallery");
const loadMore = document.querySelector(".load-more");
let value = 9

const getImageFromApi = (value) => {
    gallery.innerHTML = "";
    return getImagesApi(value).then(res => {
        const layout = res.map(image =>
            `<li class="photo-item">
                <img src="${image.largeImageURL}"/>
            </li>`
        ).join('');
        gallery.insertAdjacentHTML("beforeend", layout);
    });
}
getImageFromApi(value);

loadMore.addEventListener("click", e => {
    e.preventDefault();
    value += 9
    getImageFromApi(value);
})