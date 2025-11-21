const feedbacks = [
    {
        img: "user1.jpg",
        name: "Rohit Sharma",
        rating: 5,
        feedback: "Bhai product mast quality ka hai, totally worth it!"
    },
    {
        img: "user2.jpg",
        name: "Anjali Verma",
        rating: 4,
        feedback: "Delivery fast thi, design bhi achha hai."
    },
    {
        img: "user3.jpg",
        name: "Amit Singh",
        rating: 5,
        feedback: "Service top-notch! Highly recommended."
    },
    {
        img: "user4.jpg",
        name: "Amit Singh",
        rating: 5,
        feedback: "Service top-notch! Highly recommended."
    }

];
const track = document.getElementById("track");

// duplicate array for infinity loop
const loopArray = [...feedbacks,...feedbacks];

loopArray.forEach(item => {
    const slide = document.createElement("div");
    slide.className = "slide";

    const left = document.createElement("div");
    left.className = "circle";
    const img = document.createElement("img");
    img.src = item.img;

    const right = document.createElement("div");
    right.className = "box";

    const stars = document.createElement("div");
    stars.className = "stars";
    stars.innerHTML = "★".repeat(item.rating) + "☆".repeat(5 - item.rating);

    const p = document.createElement("p");
    p.className = "feedback-text";
    p.innerText = item.feedback;

    left.appendChild(img);
    right.appendChild(stars);
    right.appendChild(p);

    slide.appendChild(left);
    slide.appendChild(right);

    track.appendChild(slide);
});

// Auto move (smooth infinite)
let x = 0;

function animate() {
    x -= 2;
    track.style.transform = `translateX(${x}px)`;

    const slideWidth = document.querySelector(".slide").offsetWidth + 20;

    // reset position without jump
    if (Math.abs(x) >= slideWidth * feedbacks.length) {
        x = 0;
    }

    requestAnimationFrame(animate);
}

animate();
