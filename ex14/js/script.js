const wonders = [
    {
        id: 1,
        name: "Vịnh Hạ Long",
        description:
            "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        image: "images/1-vinh-ha-long.jpg",
        width: 1280,
        height: 855,
    },
    {
        id: 2,
        name: "Hang Sơn Đoòng",
        description:
            "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        image: "images/2-son-doong.jpg",
        width: 768,
        height: 1024,
    },
    {
        id: 3,
        name: "Thác Bản Giốc",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        image: "images/3-thac-ban-gioc.jpg",
        width: 1280,
        height: 960,
    },
    {
        id: 4,
        name: "Fansipan",
        description: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.',
        image: "images/4-fansipan.jpg",
        width: 1280,
        height: 854,
    },
    {
        id: 5,
        name: "Đồng bằng sông Cửu Long",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        image: "images/5-mekong.jpg",
        width: 1280,
        height: 853,
    },
    {
        id: 6,
        name: "Động Phong Nha",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        image: "images/6-phong-nha.jpg",
        width: 1280,
        height: 763,
    },
];

const wondersGrid = document.getElementById("wonders-grid");

const createWonderCard = (item) => {
    const card = document.createElement("article");
    card.className = "wonder-card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.width = item.width;
    img.height = item.height;
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "wonder-body";

    const title = document.createElement("h2");
    title.textContent = `${item.id}. ${item.name}`;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    body.append(title, desc);
    card.append(img, body);

    return card;
};

const renderWonders = () => {
    const fragment = document.createDocumentFragment();

    wonders.forEach((item) => {
        fragment.appendChild(createWonderCard(item));
    });

    wondersGrid.textContent = "";
    wondersGrid.appendChild(fragment);
};

renderWonders();
