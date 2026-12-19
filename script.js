const photos = [
  "941091149_30524406850480120_4292154656271721917_n.jpg",
  "941508408_1642109754333688_7843122938679962005_n.jpg",
  "942546237_3889967654492515_2897922470772851233_n.jpg",
  "942778742_1844888999985096_7410206907163302527_n.jpg",
  "943216234_2995526880802631_5472333678972783620_n.jpg",
  "943801003_1922557698730456_4529587808085127097_n.jpg"
];

const password = "maine bola tha is group par reel mat bhejna";
const lockedPhotos = [4];

const gallery = document.getElementById("photo-grid");

photos.forEach((filename, index) => {
  const photoNumber = index + 1;
  const isLocked = lockedPhotos.includes(photoNumber);

  const card = document.createElement("div");
  card.style.cssText = `
    position:relative;
    overflow:hidden;
    border-radius:16px;
    background:#151321;
    border:1px solid rgba(190,155,255,.2);
    padding-bottom:12px;
  `;

  const image = document.createElement("img");
  image.src = filename;
  image.alt = "Community photo";
  image.loading = "lazy";
  image.style.cssText = `
    display:block;
    width:100%;
    height:260px;
    object-fit:cover;
    ${isLocked ? "filter:blur(12px); transform:scale(1.08);" : ""}
  `;

  card.appendChild(image);

  if (isLocked) {
    const lock = document.createElement("div");
    lock.textContent = "🔒";
    lock.style.cssText = `
      position:absolute;
      inset:0;
      display:grid;
      place-items:center;
      font-size:48px;
      background:rgba(0,0,0,.12);
      cursor:pointer;
    `;

    card.appendChild(lock);

    lock.addEventListener("click", () => {
      const entered = prompt("Enter the MAJDOOR password:");

      if (entered === null) return;

      if (entered.trim() === password) {
        image.style.filter = "none";
        image.style.transform = "none";
        lock.remove();
      } else {
        alert("Wrong password! Try again.");
      }
    });
  }

  const savedLike = localStorage.getItem(`majdoor-like-${photoNumber}`);
  let liked = savedLike === "true";

  const savedCount = localStorage.getItem(`majdoor-count-${photoNumber}`);
  let likes = Number(savedCount) || 0;

  const likeButton = document.createElement("button");

  function updateLikeButton() {
    likeButton.textContent = liked
      ? `♥ Liked · ${likes}`
      : `♡ Like · ${likes}`;

    likeButton.style.color = liked ? "#ff78b4" : "white";
  }

  likeButton.style.cssText = `
    display:block;
    margin:12px auto 0;
    padding:9px 22px;
    border-radius:30px;
    border:1px solid #8d65c9;
    background:#211a32;
    cursor:pointer;
    font-size:15px;
    transition:.2s;
  `;

  updateLikeButton();

  likeButton.addEventListener("click", () => {
    liked = !liked;
    likes += liked ? 1 : -1;

    localStorage.setItem(`majdoor-like-${photoNumber}`, liked);
    localStorage.setItem(`majdoor-count-${photoNumber}`, likes);

    updateLikeButton();
  });

  card.appendChild(likeButton);
  gallery.appendChild(card);
});

const photoCount = document.getElementById("photo-count");
if (photoCount) photoCount.textContent = `${photos.length} PHOTOS`;
