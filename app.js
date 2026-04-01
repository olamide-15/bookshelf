let novelB = document.querySelector(".novelB")

let imgOne ='https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1714903717i/212872719.jpg'
let imgTwo ='https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781398501744/when-we-fell-apart-9781398501744_hr.jpg'
let imgThree ='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIWfGS2kRe__Hdpu1e-BGGhnoy6IY8kGbVRQ&s'
let imgFour ='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgCCqOeEA5K7PuW882ha9znlJDsT_-R_VI7SSDozRPCM_UQbenNQiRxC2KPcKPgmmfszP-C7BMX_Jm5nHWE911ZfBDzBqxXGH_deQmjg&s=10'
let imgFive ='https://pagebookstore.com/cdn/shop/products/images_19_6dd2eeba-9e00-4e91-a28f-80fe9ad16d80_2048x.jpg?v=1663077927'


let novels = [
    {
        id: 1,
        title:'Project Hail Mary Andy weir',
        author: 'Andy Weir',
        descp: 'science fiction',
        percent: "65",
        status: "progress",
        img: imgOne
    },
    {
        id: 2,
        title:'Educated',
        author:'Tara Westover',
        descp: 'memoir',
        percent: "30",
        status: "progress",
        img: imgTwo
    },
    {
        id: 3,
        title:'The Name of the wind',
        author:'Patrick Rothfus',
        descp: 'Fantasy',
        percent: "82",
        status: "progress",
        img: imgThree
    },
    {
        id: 4,
        title:'Deep Work',
        author:'Cal Newport',
        descp: 'Productivity',
        percent: "15",
        status: "progress",
        img: imgFour
    },
    {
        id: 5,
        title:'Circe',
        author:'Mandelline Miller',
        descp: 'Mythology',
        percent: "47",
        status: "progress",
        img: imgFive
    }
];

function createCard(novel){
    let cardEl = document.createElement('div') // stp1

    cardEl.classList.add('novel') //step 2

    cardContent = `
    <img src=${novel.img} alt="novel1">
                <div>
                    <h4>${novel.title}</h4>
                    <h5 class='fict'>${novel.descp}</h5>
                    <div class="status">
                        <h4>${novel.status}</h4>
                        <span>${novel.percent}%</span>
                    </div>

                    <div class="line">
                        <h1></h1>
                        <h2></h2>
                    </div>
                    
                </div>
    `   //step3
    cardEl.innerHTML = cardContent // step 4  

    novelB.appendChild(cardEl) //step 5
}

novels.map(function(novel){
    return createCard(novel)
})

