
const photos = [
  "941091149_30524406850480120_4292154656271721917_n.jpg",
  "941508408_1642109754333688_7843122938679962005_n.jpg",
  "942546237_3889967654492515_2897922470772851233_n.jpg",
  "942778742_1844888999985096_7410206907163302527_n.jpg",
  "943216234_2995526880802631_5472333678972783620_n.jpg",
  "943548270_1735329558169661_1741286710118969947_n.jpg",
  "943801003_1922557698730456_4529587808085127097_n.jpg",
  "Screenshot 2026-12-07 191301.png"
];

const password = "maine bola tha is group par reel mat bhejna";
const lockedPhotos = [4, 7];

const gallery = document.getElementById("photo-grid");
const notice = document.querySelector(".notice");

if (notice) notice.style.display = "none";

photos.forEach((filename, index) => {
  const photoNumber = index + 1;
  const isLocked = lockedPhotos.includes(photoNumber);

  const card = document.createElement("div");
  card.style.cssText = `
    position:relative;
    overflow:hidden;
    border-radius:14px;
    background:#14161d;
    border:1px solid #393044;
    cursor:${isLocked ? "pointer" : "default"};
  `;

  const image = document.createElement("img");
  image.src = filename;
  image.alt = `Photo ${photoNumber}`;
  image.loading = "lazy";
  image.style.cssText = `
    display:block;
    width:100%;
    height:260px;
    object-fit:cover;
    ${isLocked ? "filter:blur(12px); transform:scale(1.08);" : ""}
  `;

  const caption = document.createElement("p");
  caption.textContent = `Photo ${photoNumber}`;
  caption.style.cssText = `
    margin:0;
    padding:12px;
    text-align:center;
    color:#f4f5f7;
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
      background:rgba(0,0,0,0.12);
    `;

    card.appendChild(lock);

    card.addEventListener("click", () => {
      const entered = prompt("Enter the MAJDU password:");

      if (entered === null) return;

      if (entered.trim() === password) {
        image.style.filter = "none";
        image.style.transform = "none";
        lock.remove();
        card.style.cursor = "default";
      } else {
        alert("Wrong password! Try again.");
      }
    });
  }

  card.appendChild(caption);
  gallery.appendChild(card);
});

document.getElementById("photo-count").textContent =
  `${photos.length} PHOTOS`;
