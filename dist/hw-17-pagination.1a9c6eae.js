let e=document.querySelector(".gallery"),t=document.querySelector(".load-more"),o=9,r=t=>(e.innerHTML="",fetch(`https://pixabay.com/api/?key=53972263-c9e9823441f8f52f69cf141bb&editors_choice=true&image_type=photo&per_page=${t}`).then(e=>e.json()).then(e=>e.hits).then(t=>{let o=t.map(e=>`<li class="photo-item">
                <img src="${e.largeImageURL}"/>
            </li>`).join("");e.insertAdjacentHTML("beforeend",o)}));r(9),t.addEventListener("click",e=>{e.preventDefault(),r(o+=9)});
//# sourceMappingURL=hw-17-pagination.1a9c6eae.js.map
