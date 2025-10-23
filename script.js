

fetch('./restaurants.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    console.log("Loaded list:", data);
    renderCards(data);
    const filterButton = document.getElementById('filterButton');
    filterButton.addEventListener('click',popup.bind(null,data));

    const ratingFilterButton = document.getElementById('ratingFilter');
    ratingFilterButton.addEventListener('click',ratingFilter.bind(null,data));

    const alcoholFilterButton = document.getElementById('alcoholFilter');
    alcoholFilterButton.addEventListener('click',alcoholFilter.bind(null,data));

    const statusFilterButton = document.getElementById('statusFilter');
    statusFilterButton.addEventListener('click',statusFilter.bind(null,data));

  })
  .catch(error => {
    console.error('Error loading JSON:', error);
  });

function renderCards(resto){
    const myContainer = document.getElementById('container');
    resto.forEach(element => {
        // created a card and added the cardImage  div
        const card = document.createElement('div');
        card.classList.add('card');
        const cardimage = document.createElement('div');
        cardimage.classList.add('cardImage');
        const img = document.createElement('img');
        img.src = element.image;
        cardimage.appendChild(img);
        card.appendChild(cardimage);

        // create a namerating div
        const ratingdiv = document.createElement('div');
        ratingdiv.classList.add('nameRating');
        const p1 = document.createElement('p');
        const p2 = document.createElement('p');
        const ratediv = document.createElement('div');
        ratediv.classList.add('rating');
        p1.textContent = element.name;
        p2.textContent = `${element.rating} ★`;
        ratediv.appendChild(p2);
        ratingdiv.appendChild(p1);
        ratingdiv.appendChild(ratediv);
        card.appendChild(ratingdiv);

        // creating an address div
        const addressdiv = document.createElement('div');
        addressdiv.classList.add('addressPrice');
        const pa = document.createElement('p');
        const pb = document.createElement('p');
        pa.textContent = element.address;
        pb.textContent = `₹${element.price}`;
        addressdiv.appendChild(pa);
        addressdiv.appendChild(pb);
        card.appendChild(addressdiv);

        // creating status and distance div 
        const statusdiv = document.createElement('div');
        statusdiv.classList.add('statusdistance');
        const px = document.createElement('p');
        const py = document.createElement('p');
        if(element.open){
          px.textContent = "Open Currently";
        }else{
          px.textContent = 'Closed Currently'
        }
        py.textContent = `${element.distance} km`;
        statusdiv.appendChild(px);
        statusdiv.appendChild(py);
        card.appendChild(statusdiv);

        myContainer.appendChild(card);
    });
}
function refresh(){
  document.getElementById('container').innerHTML = '';
}
function popup(resto){
  const mypopup = document.getElementById('popup');
  mypopup.style.display = 'flex';
  const closeButton = document.getElementById('close');
  closeButton.addEventListener('click',()=>{
    mypopup.style.display = 'none';
  });
  const applyButton = document.getElementById("apply");
  applyButton.addEventListener('click',()=>{
    refresh();
    const selected = document.querySelector('input[name="filter"]:checked');
    let sortedData = null;
    if(selected.value === 'rating'){
      sortedData = resto.sort((a,b)=>b.rating - a.rating);
    }else if(selected.value === 'costLH'){
      sortedData = resto.sort((a,b)=>a.price - b.price);
    }else if(selected.value === 'costHL'){
      sortedData = resto.sort((a,b)=>b.price - a.price);
    }else if(selected.value === 'distance'){
      sortedData = resto.sort((a,b)=>a.distance - b.distance);
    }
    renderCards(sortedData);
    mypopup.style.display = 'none';
  });
}
function ratingFilter(resto){
  refresh();
  let newCards = resto.filter((obj)=>{
    return obj.rating >= 4.5;
  });
  renderCards(newCards);
}
function alcoholFilter(resto){
  refresh();
  let newCards = resto.filter((obj)=>{
    return obj.alcoholAllowed;
  });
  renderCards(newCards);
}
function statusFilter(resto){
  refresh();
  let newCards = resto.filter((obj)=>{
    return obj.open;
  });
  renderCards(newCards);
}
// {
//   "name": "Sunset Grille",
//   "image": "./images/7.avif",
//   "rating": 4.8,
//   "alcoholAllowed": false,
//   "open": false,
//   "distance": 7.9,
//   "price": 200,
//   "address": "840 Hickory Ln, Minneapolis, MN 55401"
// }
