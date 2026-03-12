


const davlat = document.getElementById("parent")
 const Shlapa = document.getElementById("input")

const abraham = [
 {
    id: "1",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/115-Red_1_300x.png?v=1675859737",
    name: "Airdopes 115",
    desc1: "bestSellers",
    fulldesc:
      " Bluetooth Calling Smartwatch with 1.69 (4.29 cm) HD Curved Display, 150+ Watch Faces, Heart Rate & SPO2 Monitoring",
    price: "1009",
    count: 1,
  },
  {
    id: "2",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/cream_300x.png?v=1668756103",
    name: "Airdopes 131",
    desc1: "bestSellers",
    fulldesc:
      "Wireless Earbuds with upto 60 Hours Playback, 13mm Drivers and IWP Technology, 650mah C type Charging Case",
    price: "1099",
    count: 1,
  },
  {
    id: "3",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/Grey_560cad08-698b-45d6-a3dd-d10ae3fec8ee_300x.png?v=1657775492",
    name: "Airdopes 131 PRO",
    desc1: "bestSellers",
    fulldesc:
      "Wireless Earbuds with ENx™ Noise cancellation technology, BEAST mode, 45 hours of battery life, IPX5 Sweat & Water Resistance",
    price: "1290",
    count: 1,
  },
  {
    id: "4",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/main_white_600x.png?v=1641206209",
    name: "Airdopes 161",
    desc1: "bestSellers",
    fulldesc:
      "Wireless Earbuds with Massive Playback of upto 17 Hour, IPX5 Water & Sweat Resistance, IWP Technology, Type C Interface",
    price: "1300",
    count: 1,
  },
  {
    id: "5",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/wave-call--4_600x.png?v=1658295340",
    name: "Wave Call",
    desc1: "bestSellers",
    fulldesc:
      " Bluetooth Calling Smartwatch with 1.69 (4.29 cm) HD Curved Display, 150+ Watch Faces, Heart Rate & SPO2 Monitoring",
    price: "1990",
    count: 1,
  },
  {
    id: "6",
    pic: "https://m.media-amazon.com/images/I/61dGwBIwaDL.jpg",
    name: "Airdopes 141 ",
    desc1: "topEarbuds",
    fulldesc:
      " Bluetooth Calling Smartwatch with 1.69 (4.29 cm) HD Curved Display, 150+ Watch Faces, Heart Rate & SPO2 Monitoring",
    price: "1299",
    count: 1,
  },
  {
    id: "7",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/c2386af9-4349-432f-8ba5-2b6aa06025c8_600x.png?v=1668756103",
    name: "Airdopes 131",
    desc1: "topEarbuds",
    fulldesc:
      "Wireless Earbuds with upto 60 Hours Playback, 13mm Drivers and IWP Technology, 650mah C type Charging Case",
    price: "1099",
    count: 1,
  },
  {
    id: "8",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/main_white_9263689b-ad66-47cd-8183-f59685e1dff6_600x.png?v=1671193643",
    name: "Airdopes 163",
    desc1: "topEarbuds",
    fulldesc:
      "Wireless Earbuds with Massive Playback of upto 17 Hour, IPX5 Water & Sweat Resistance, IWP Technology, Type C Interface",
    price: "1399",
    count: 1,
  },
  {
    id: "9",
    pic: "https://cdn.shopify.com/s/files/1/0057/8938/4802/products/grey_92c7203d-e618-4992-864f-cc69f45cbdb2_600x.png?v=1673001301",
    name: "Airdopes 141 ",
    desc1: "topEarbuds",
    fulldesc:
      " Bluetooth Calling Smartwatch with 1.69 (4.29 cm) HD Curved Display, 150+ Watch Faces, Heart Rate & SPO2 Monitoring",
    price: "1499",
    count: 1,
  },
  {
    id: "10",
    pic: "https://avatars.mds.yandex.net/get-mpic/4559636/2a000001966fff1f65c3eef953855423544d/optimize",
    name: "Airdopes 131 PRO",
    desc1: "topEarbuds",
    fulldesc:
      "Wireless Earbuds with ENx™ Noise cancellation technology, BEAST mode, 45 hours of battery life, IPX5 Sweat & Water Resistance",
    price: "1299",
    count: 1,
  },

]
function RenderList(Array){
    Array.map(item =>{
    const Qoriaka = document.createElement('div')
    Qoriaka.innerHTML = `
<div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img class="w-[200px]"
      src="${item.pic}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${item.name}</h2>
    <p>${item.fulldesc}</p>
        <div>
        <span>${item.desc1}</span>
        <span>${item.price}</span>
    </div>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>

    ` 


    davlat.append(Qoriaka)
})
}


RenderList(abraham)




Shlapa.addEventListener('input' , ()=> {
davlat.innerHTML = ''
const filterProduct = abraham.filter(prod => prod.name.toLocaleLowerCase().includes(Shlapa.value) || prod.desc1.toLocaleLowerCase().includes(Shlapa.value))

RenderList(filterProduct)
})