// --- 1. 打字機特效 (Hero Title) ---
// 陣列內容改為中英文結合，展現全端特質
const words = ["UI/UX 視覺設計.", "Python 開發.", "前端網頁架構.", "Lua 腳本邏輯."];
let i = 0; let j = 0; let currentWord = ""; let isDeleting = false;
const typeWriterElement = document.getElementById("typewriter");

function typeEffect() {
    currentWord = words[i];
    if (isDeleting) {
        typeWriterElement.textContent = currentWord.substring(0, j - 1); j--;
    } else {
        typeWriterElement.textContent = currentWord.substring(0, j + 1); j++;
    }
    let typeSpeed = isDeleting ? 40 : 80;
    if (!isDeleting && j === currentWord.length) { typeSpeed = 2000; isDeleting = true; } 
    else if (isDeleting && j === 0) { isDeleting = false; i = (i + 1) % words.length; typeSpeed = 500; }
    setTimeout(typeEffect, typeSpeed);
}
document.addEventListener("DOMContentLoaded", typeEffect);

// --- 2. 終端機游標閃爍動態 ---
setInterval(() => {
    const cursor = document.querySelector('.type-anim');
    if(cursor) cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
}, 500);

// --- 3. 交叉進場動畫 (Intersection Observer) ---
const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
const crossBg = document.getElementById('crossBg');

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // 當左側區塊出現時，觸發背景交叉線條
            if(entry.target.classList.contains('reveal-left')) {
                crossBg.classList.add('active');
            }
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }); // 稍微調低觸發門檻，對手機版更友善
revealElements.forEach(el => revealObserver.observe(el));

// --- 4. 導航列平滑捲動 ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        // 依據螢幕寬度決定上方留白，避免手機版導覽列擋住標題
        const offset = window.innerWidth < 768 ? 90 : 70;
        window.scrollTo({
            top: document.querySelector(this.getAttribute('href')).offsetTop - offset, 
            behavior: 'smooth'
        });
    });
});

// --- 5. Discord Webhook 串接設定 ---
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const statusDiv = document.getElementById('form-status');

// 保留您提供的 Webhook URL
const DISCORD_WEBHOOK_URL = 'https://real-discord-proxy.asd3879369.workers.dev'; 

if(contactForm){
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('senderName').value;
        const email = document.getElementById('senderEmail').value;
        const message = document.getElementById('messageContent').value;

        submitBtn.innerHTML = 'EXECUTING... <span>(傳送中)</span>';
        submitBtn.disabled = true;
        statusDiv.style.display = 'none'; statusDiv.className = '';

        const payload = {
            username: "ReaL System Protocol",
            embeds: [{
                title: "🔔 收到新的網站表單訊息",
                color: 39168, // Hacker Green
                fields: [
                    { name: "傳送者 (Name)", value: `\`${name}\``, inline: true },
                    { name: "聯絡信箱 (Email)", value: `\`${email}\``, inline: true },
                    { name: "訊息內容 (Payload)", value: `\`\`\`${message}\`\`\`` }
                ],
                footer: { text: "來自 ReaL.Studio 網站自動通報系統" },
                timestamp: new Date().toISOString()
            }]
        };

        try {
            const response = await fetch(DISCORD_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                contactForm.reset();
                statusDiv.innerHTML = '> Payload successfully delivered.<br>訊息已成功發送！';
                statusDiv.className = 'status-success';
            } else throw new Error('Network Error');
        } catch (error) {
            statusDiv.innerHTML = '> Error: Connection refused.<br>發送失敗，請稍後再試。';
            statusDiv.className = 'status-error';
        } finally {
            statusDiv.style.display = 'block';
            submitBtn.innerHTML = 'POST /api/message <span>(發送訊息)</span>';
            submitBtn.disabled = false;
        }
    });
}