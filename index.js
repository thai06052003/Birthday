const giftBox = document.getElementById('giftBox');
const message = document.getElementById('message');
const birthdayText = document.getElementById("birthdayText");
const birthdayMusic = document.getElementById("birthdayMusic");

const texts = [
    "Chúc cậu sinh nhật thật vui vẻ, luôn tươi cười và xinh đẹp như hoa 🌸✨",
    "Tuổi mới sẽ đầy ắp niềm vui may mắn gõ cửa mỗi ngày 🍀📚",
    "Tuổi mới chúc cậu có được tất cả, niềm vui đầy ắp, mọi ước mơ đều thành hiện thực nhé! 🎁🎂🎉"
];

//const linkGif = "./123.gif"
const linkGif = "./I_Love_You_Hearts_GIF_by_Kennysgifs.gif"

giftBox.addEventListener('click', () => {
    giftBox.style.display = 'none';
    setTimeout(() => {
        message.style.display = 'block';

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
            confetti.style.animationDelay = `${Math.random() * 5}s`;
            document.body.appendChild(confetti);
        }
    }, 1000);
    birthdayMusic.play();
});

function typeWriter(texts, element, textIndex = 0, i = 0) {
    if (textIndex < texts.length) {
        const text = texts[textIndex];
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            setTimeout(() => typeWriter(texts, element, textIndex, i + 1), 40); // Tốc độ gõ
        } else {
            setTimeout(() => {
                element.innerHTML += '<br>'; // Xóa nội dung cũ
                typeWriter(texts, element, textIndex + 1); // Chuyển sang đoạn văn tiếp theo
            }, 2000); // Đợi 2 giây rồi chuyển quan đoạn khác
        }
    } else {
        // Thêm gif
        setTimeout(() => {
            const imgGift = document.createElement('img');
            imgGift.classList.add('img-gift');
            imgGift.src = linkGif;
            imgGift.alt = 'Birthday GIF';
            message.appendChild(imgGift);
        }, 1500);
    }
}

giftBox.addEventListener("click", () => {
    message.classList.remove("hidden");
    message.classList.add("show");


    setTimeout(() => {
        typeWriter(texts, birthdayText);
    }, 5000);
});
