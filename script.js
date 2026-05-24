const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");
const items = playlist.querySelectorAll("li");
const prevBtn = document.getElementById("prev");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const toggleListBtn = document.getElementById("toggleList");
const currentTitle = document.getElementById("current-title");
const musicContainer = document.getElementById("musicContainer");
const playIcon = playBtn.querySelector("i");

let currentTrack = 0;

// Hàm tải bài hát và đồng bộ giao diện
function loadTrack(index) {
  currentTrack = index;
  audio.src = items[currentTrack].getAttribute("data-src");
  
  // Chỉ hiển thị tên bài hát sạch sẽ
  currentTitle.textContent = items[currentTrack].textContent;
  
  // Highlight trạng thái Active trong list
  items.forEach(li => li.classList.remove("active"));
  items[currentTrack].classList.add("active");
}

// Xử lý bật/tắt icon và class xoay đĩa
function setPlayingState(isPlaying) {
  if (isPlaying) {
    musicContainer.classList.add("playing");
    playIcon.className = "fas fa-pause";
  } else {
    musicContainer.classList.remove("playing");
    playIcon.className = "fas fa-play";
  }
}

// Bấm trực tiếp vào danh sách bài
items.forEach((item, index) => {
  item.addEventListener("click", () => {
    loadTrack(index);
    audio.play();
    setPlayingState(true);
  });
});

// Điều khiển nút Play/Pause
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    setPlayingState(true);
  } else {
    audio.pause();
    setPlayingState(false);
  }
});

// Chuyển sang bài tiếp theo
nextBtn.addEventListener("click", () => {
  let nextIndex = (currentTrack + 1) % items.length;
  loadTrack(nextIndex);
  audio.play();
  setPlayingState(true);
});

// Quay lại bài trước
prevBtn.addEventListener("click", () => {
  let prevIndex = (currentTrack - 1 + items.length) % items.length;
  loadTrack(prevIndex);
  audio.play();
  setPlayingState(true);
});

// Hết bài tự chuyển tiếp luôn không đứng hình
audio.addEventListener("ended", () => {
  nextBtn.click();
});

// Hiện/Ẩn danh sách bài hát
toggleListBtn.addEventListener("click", () => {
  playlist.classList.toggle("hidden");
  
  const isHidden = playlist.classList.contains("hidden");
  toggleListBtn.innerHTML = isHidden 
    ? `<i class="fas fa-list"></i> Danh sách`
    : `<i class="fas fa-times"></i> Đóng lại`;
});

// Tự động nạp bài đầu tiên khi load ứng dụng
loadTrack(currentTrack);
