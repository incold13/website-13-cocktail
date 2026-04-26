const drinks = [
    {
        imgSrc: "./assets/lavande.jpg",
        title: "LAVANDE",
        desc: "A DELICATE AND FLORAL APERITIF WITH NOTES OF LAVENDER AND CHAMOMILE.",
        linkText: "FIND NEAR YOU"
    },
    {
        imgSrc: "./assets/primavera.jpg", 
        title: "PRIMAVERA",
        desc: "A REFRESHING AND VIBRANT APERITIF WITH BRIGHT CITRUS NOTES.",
        linkText: "FIND NEAR YOU"
    },
    {
        imgSrc: "./assets/spezia.jpg", 
        title: "SPEZIA",
        desc: "A BOLD, SPICED APERITIF FEATURING CARDAMOM, GINGER, AND CINNAMON.",
        linkText: "FIND NEAR YOU"
    }
];
const productsGrid = document.getElementById('products');

productsGrid.innerHTML = drinks.map(
    item => `
        <div class="card">
            <div class="card_img_wrap">
                <img src="${item.imgSrc}" alt="${item.title}">
                <p class="card_title">${item.title}</p>
            </div>
            <div class="card_info">
                <p class="card_desc">${item.desc}</p>
                <a href=""><p>${item.linkText}</p></a>
            </div>
        </div>
    `
).join('');