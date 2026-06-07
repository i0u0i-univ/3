/* ========================= */
/* 요소 선택 */
/* ========================= */

const boxes = document.querySelectorAll(".treasure-box");
const modal = document.getElementById("galleryModal");
const modalTitle = document.getElementById("modalTitle");
const galleryGrid = document.getElementById("galleryGrid");
const closeBtn = document.getElementById("closeModal");

const themeDescription =
document.getElementById("themeDescription");

const musicPlayer =
document.getElementById("musicPlayer");

/* ========================= */
/* 안내문 자동 제거 */
/* ========================= */

setTimeout(() => {

    const message =
    document.getElementById("welcomeMessage");

    if(message){

        message.style.opacity = "0";

        setTimeout(() => {

            message.style.display = "none";

        },1000);

    }

},5000);

/* ========================= */
/* 사진 데이터 */
/* ========================= */

const galleryData = {

    cloud : [

        "images/cloud/cloud1.jpg",
        "images/cloud/cloud2.jpg",
        "images/cloud/cloud3.jpg",
        "images/cloud/cloud4.jpg",
        "images/cloud/cloud5.jpg",
        "images/cloud/cloud6.jpg"

    ],

    book : [

        "images/book/book1.jpg",
        "images/book/book2.jpg",
        "images/book/book3.jpg",
        "images/book/book4.jpg",
        "images/book/book5.jpg",
        "images/book/book6.jpg"

    ],

    hobby : [

        "images/hobby/hobby1.jpg",
        "images/hobby/hobby2.jpg",
        "images/hobby/hobby3.jpg",
        "images/hobby/hobby4.jpg",
        "images/hobby/hobby5.jpg",
        "images/hobby/hobby6.jpg"

    ]

};

/* ========================= */
/* 제목 데이터 */
/* ========================= */

const titleMap = {

    cloud : "☁️ 내가 좋아하는 하늘사진",

    book : "📚 내가 좋아하는 책",

    hobby : "🎨 나의 취미생활"

};

/* ========================= */
/* 설명 데이터 */
/* ========================= */

const descriptionMap = {

    cloud :
    "바쁜 하루 속에서도 고개를 들면 늘 다른 모습의 하늘이 있었다.",

    book :
    "내가 좋아하는 책들을 모아둔 공간이다.",

    hobby :
    "나를 행복하게 만드는 취미들의 기록이다."

};

/* ========================= */
/* 음악 데이터 */
/* ========================= */

const youtubeMap = {

    cloud :
    "https://www.youtube.com/embed/Xm_lFb3UA-w",

    book :
    "https://www.youtube.com/embed/OY6Xkgyccd4",

    hobby :
    "https://www.youtube.com/embed/5K4TIQXCmPQ"

};

/* ========================= */
/* 보물상자 클릭 */
/* ========================= */

boxes.forEach(box => {

    box.addEventListener("click", () => {

        const theme =
        box.dataset.theme;

        changeChest(box);

        openGallery(theme);

    });

});

/* ========================= */
/* 상자 열기 */
/* ========================= */

function changeChest(currentBox){

    document
    .querySelectorAll(".chest-image")
    .forEach(img => {

        img.src =
        "images/chest/treasure-closed.png";

    });

    const currentImage =
    currentBox.querySelector(".chest-image");

    currentImage.src =
    "images/chest/treasure-open.png";

}

/* ========================= */
/* 갤러리 열기 */
/* ========================= */

function openGallery(theme){

    modal.classList.add("active");

    modalTitle.textContent =
    titleMap[theme];

    themeDescription.textContent =
    descriptionMap[theme];

    musicPlayer.innerHTML =

    `
    <iframe
    src="${youtubeMap[theme]}"
    title="music"
    allowfullscreen>
    </iframe>
    `;

    galleryGrid.innerHTML = "";

    galleryData[theme]
    .forEach((path,index) => {

        const card =
        document.createElement("div");

        card.classList.add("photo-card");

        card.innerHTML =
        `
        <img src="${path}" alt="photo">
        `;
        galleryGrid.appendChild(card);

    });

}

/* ========================= */
/* 모달 닫기 */
/* ========================= */

closeBtn.addEventListener("click", closeGallery);

/* ========================= */
/* 바깥 클릭 */
/* ========================= */

window.addEventListener("click", (e) => {

    if(e.target === modal){

        closeGallery();

    }

});

/* ========================= */
/* 닫기 함수 */
/* ========================= */

function closeGallery(){

    modal.classList.remove("active");

    musicPlayer.innerHTML = "";

    document
    .querySelectorAll(".chest-image")
    .forEach(img => {

        img.src =
        "images/chest/treasure-closed.png";

    });

}
