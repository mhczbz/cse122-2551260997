const wonders = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    description:
      "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
  },
  {
    id: 2,
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
  },
  {
    id: 3,
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
  },
  {
    id: 4,
    name: "Fansipan",
    description: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.',
    image: "images/4-fansipan.jpg",
  },
  {
    id: 5,
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
  },
  {
    id: 6,
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
  },
];

function renderWonders() {
  const grid = document.getElementById("wonders-grid");
  let html = "";

  for (let i = 0; i < wonders.length; i++) {
    const item = wonders[i];
    html += `
            <article class="wonder-card">
                <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
                <div class="wonder-body">
                    <h2>${item.id}. ${item.name}</h2>
                    <p>${item.description}</p>
                </div>
            </article>
        `;
  }

  grid.innerHTML = html;
}

renderWonders();
