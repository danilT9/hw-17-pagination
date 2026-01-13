export const getImagesApi = (value) => {
    return fetch(`https://pixabay.com/api/?key=53972263-c9e9823441f8f52f69cf141bb&editors_choice=true&image_type=photo&per_page=${value}`)
    .then(res => res.json())
    .then(res => res.hits);
}