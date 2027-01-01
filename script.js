
// FLOATING HEARTS ❤️

function createFloatingHeart() {
    const heart = document.createElement("div");

    heart.classList.add("floating-heart");
    heart.innerHTML = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration =
        (4 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createFloatingHeart, 900);


// GOLDEN SPARKLES ✨

function createSparkle() {
    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");
    sparkle.innerHTML = "✦";

    sparkle.style.left = Math.random() * 95 + "vw";
    sparkle.style.top = Math.random() * 90 + "vh";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

setInterval(createSparkle, 700);


// A LITTLE SMILE 😊

function showSmile() {
    const message = document.getElementById("surprise-message");

    message.innerHTML = `
        <h2>Hey You! 😊</h2>

        <p>
            Just a little reminder:
            You deserve lots of smiles,
            happy moments and good surprises!
        </p>

        <h2>Keep Shining! ✨</h2>
    `;
}


// A WISH FOR YOU ✨

function showWish() {
    const message = document.getElementById("surprise-message");

    message.innerHTML = `
        <h2>My Wishes For You ✨</h2>

        <p>
            May this year bring you happiness,
            beautiful memories, success,
            peace and countless reasons to smile.
        </p>

        <h2>Have a Beautiful 2027! ❤️</h2>
    `;
}


// A LITTLE LETTER 💌

function openLetter() {
    const message = document.getElementById("surprise-message");

    message.innerHTML = `
        <p class="small-heading">
            A MESSAGE FROM MY HEART
        </p>

        <h1>I'm Sorry ❤️</h1>

        <p class="intro">
            I know there have been moments when
            my words and actions have hurt you.
            I genuinely feel sorry for that.
        </p>

        <p class="intro">
            I never wanted to make you feel
            unimportant. You mean a lot to me,
            and I'm sorry for the moments when
            my actions didn't show that.
        </p>

        <p class="intro">
            I know I cannot change the moments
            that have already passed, but I can
            learn from them. I hope that with time,
            you can see the effort I'm putting into
            becoming more understanding, patient
            and thoughtful through the little
            things I do.
        </p>

        <p class="intro">
    I made this little website because
    I wanted you to feel loved and reminded
    of how special you are. I didn't make it
    expecting anything in return; I just wanted
    to do something thoughtful for you and
    hopefully bring a smile to your face.
        </p>

        <h2>You mean a lot to me. ❤️</h2>

<p class="intro">
    I LOVE YOU DIKSHA❤️, and I hope you never forget
    how special you are to me.
</p>

        <p class="intro">
            Wishing you a year filled with
            happiness, peace and beautiful moments.
        </p>

        <p class="small-heading">
            HAPPY NEW YEAR 2027 ✨
        </p>
    `;
}
