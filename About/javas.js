const aboutData = {
    awards: [
        { year: "2025", title: "BEST BOTANICAL BLEND" },
        { year: "2025", title: "GOLD MEDAL – BITTERSWEET CATEGORY" },
        { year: "2024", title: "BEST SUSTAINABLE PACKAGING" },
        { year: "2024", title: "ECO-FRIENDLY BRAND OF THE YEAR" },
        { year: "2023", title: "EDITOR'S CHOICE – BEST APERITIF" },
        { year: "2023", title: "MOST ELEGANT BOTTLE DESIGN" },
        { year: "2022", title: "BEST LOW & NO ALCOHOL BEVERAGE" }
    ],
    contact: {
        phone: "415-555-4567",
        email: "HELLO@FIGMA.COM",
        social: "@FIGMA"
    }
};

const container = document.getElementById('about_container');

container.innerHTML = `
    <div class="recognition">
        <div class="rec_list">
            <p class="rec_header">RECOGNITION</p>
            ${aboutData.awards.map(award => `
                <div class="award_item">
                    <span>${award.year}</span>
                    <p>${award.title}</p>
                </div>
            `).join('')}
        </div>
    </div>
    <div class="image_block">
        <img src="./assets/about1.jpg" alt="">
        <div class="founder_label">
            <div class ="founder_all">
               <div class="founder_tag">FOUNDER</div>
            </div>
            <h2>MIKE VERA</h2>
            <img src="./assets/Decorative border.png" alt="">
        </div>
    </div>
    <div class="image_block">
        <img src="./assets/about2.jpg" alt="">
    </div>
    <div class="contacts">
        <div class="contact_content">
            <div class="contact_info">
               <p>CONTACT</p>
               <div class="info_row">
                 <p>PHONE</p>
                 <p>${aboutData.contact.phone}</p>
               </div>
               <div class="info_row">
                  <p>EMAIL</p>
                  <p>${aboutData.contact.email}</p>
               </div>
               <div class="info_row">
                  <p>SOCIAL</p>
                  <p>${aboutData.contact.social}</p>
               </div>
            </div>
            <div class="est_text">
               <hr class ="est_hr">
               <p>EST.2005</p>
            </div>
        </div>
    </div>
`;