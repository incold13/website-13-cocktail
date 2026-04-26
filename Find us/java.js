const stockData = [
    { 
        region: "USA", 
        name: "THE ARTISANAL GROCER", 
        email: "HELLO@FIGMA.COM", 
        phone: "415-123-4567" 
    },
    { 
        region: "EUROPE", 
        name: "LE MARCHÉ BIO", 
        email: "HELLO@FIGMA.COM" 
    },
    { 
        region: "ASIA", 
        name: "KURASHI & CO.", 
        email: "HELLO@FIGMA.COM" 
    }
];

const container = document.getElementById('stock_container');

container.innerHTML = `
    <p class="card_title">OUR STOCK LISTS</p>
    <div class="stock_list">
        ${stockData.map(item => `
            <div class="stock_item">
                <p class="region">${item.region}</p>
                <div class="details">
                    <p>${item.name}</p>
                    <p>${item.email}</p>
                    ${item.phone ? `<p>${item.phone}</p>` : ''} 
                </div>
            </div>
        `).join('')}
    </div>
`;