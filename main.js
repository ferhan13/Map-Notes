import { detecIcon, detecType, setStorage } from "./helpers.js";

// HTML den Gelenler
const form = document.querySelector("form");
const list = document.querySelector("ul");

// olay izleyicileri
form.addEventListener("submit", handleSubmit);
list.addEventListener("click", handleClick);


// ortak kullanım alanı
let map;
let coords = [];
let notes =JSON.parse(localStorage.getItem("notes")) || [];
let layerGroup = [];
//* Kullanıcının konumunu öğrenme
navigator.geolocation.getCurrentPosition(
    loadMap,
   
);

    // haritaya tıklanınca çalışır
    function onMapClick(e) {
      form.style.display = "flex";
      coords = [e.latlng.lat, e.latlng.lng];
      console.log(coords);
      console.log(localStorage.getItem("notes"))
    }

    //* Kullanıcının konumuna göre ekrana haritayı gösterme
function loadMap(e) {
    // haritanın kurulumu
   map = new L.map("map").setView([e.coords.latitude, e.coords.longitude], 10);   
   L.control;
   // Haritanın nasıl gözükeceğini belirler
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Harita da ekrana basılacaksa imleçleri tutacağımız katman
layerGroup = L.layerGroup().addTo(map);

// localden gelen notesları listeleme
renderNotelist(notes);

map.on("click", onMapClick);
}
// ekrana marker basma
function renderMarker(item) {
    console.log(item);
    // markers oluşturma
    L.marker(item.coords,{icon: detecIcon(item.status)})
    // imleçlerin olduğu katmana ekler
    .addTo(layerGroup)
    // üzerine tıklanınca açılacak popup ekleme
    .bindPopup(`${item.desc}`);
}


// form gönderildiğinde çalışır
function handleSubmit(e) {
    e.preventDefault();
    console.log(e);
    const desc = e .target[0].value;
    const date = e.target[1].value;
    const status = e.target[2].value;
    
    // notes dizisine eleman ekleme
    notes.push({id: new Date().getTime(), desc, date, status, coords}); 
    console.log(notes);
    // local storage gün
    setStorage(notes);

    renderNotelist(notes)


    // form gönderildiğinde kapanır 
    form.style.display = "none";
 }

 function renderNotelist(item) {
   list.innerHTML = "";

   layerGroup.clearLayers();
   item.forEach((item) => {
    const listElement = document.createElement("li");
    // datasına sahip olduğu id ekleme
    listElement.dataset.id = item.id;
    listElement.innerHTML = `

        <div>
           <p>${item.desc}</p>
           <p><span>Tarih</span>${item.date}</p>
           <p><span>Durum</span>${detecType(item.status)}</p>
        </div> 
        <i class="bi bi-x" id="delete"></i>
        <i class="bi bi-airplane-fill" id="fly"></i>
    `;
    list.insertAdjacentElement("afterbegin", listElement);
    // Ekrana marker basma
    renderMarker(item);
   });
 }

 function handleClick(e) {
    console.log(e.target.id);
    // güncellenecek elemanın id sini öğrenme
    const id = e.target.parentElement.dataset.id;
    console.log(notes);
    if (e.target.id === "delete") {
        console.log("tıklanıldı");
        // idsini bildiğimiz elemanı diziden kaldırma
      notes = notes.filter((note) => note.id != id);
      console.log(notes);

      // local storage güncelleme
      setStorage(notes);
      // ekran güncelle
      renderNotelist(notes);
 }

 if (e.target.id === "fly") {
    const note = notes.find((note) => note.id == id);
    map.flyTo(note.coords);
 }
 }

    
 