console.log("Lets write javascript");

// all songs ka data
const mySongs = [
  {
    img: "img/Baqarar.jpg",
    name: "Baqarar",
    writter: "Talwinder",
    url: "songs/Baqarar.mp3",
  },
  {
    img: "img/Barish.jpg",
    name: "Barish",
    writter: "Talwinder",
    url: "songs/Barish.mp3",
  },
  {
    img: "img/Dorma.jpg",
    name: "Dorma",
    writter: "Rock OP",
    url: "songs/Dorma.mp3",
  },
  {
    img: "img/Dunya.jpg",
    name: "Dunya",
    writter: "Rock OP",
    url: "songs/Dunya.mp3",
  },
  {
    img: "img/Esliya.jpg",
    name: "Esliya",
    writter: "Talwinder",
    url: "songs/Esliya.mp3",
  },
  {
    img: "img/Gabro.jpg",
    name: "Gabro",
    writter: "Amir Ali",
    url: "songs/Gabro.mp3",
  },
  {
    img: "img/Ghaam.jpg",
    name: "Ghaam",
    writter: "Talwinder",
    url: "songs/Ghaam.mp3",
  },
  {
    img: "img/Matarahoya.jpg",
    name: "Ma tara hoya",
    writter: "Talwinder",
    url: "songs/Matarahoya.mp3",
  },
  {
    img: "img/Motivate.jpg",
    name: "Motivate",
    writter: "Rock OP",
    url: "songs/Motivate.mp3",
  },
  {
    img: "img/Palpal.jpg",
    name: "Palpal",
    writter: "Talwinder",
    url: "songs/Palpal.mp3",
  },
  {
    img: "img/Raksambka.jpg",
    name: "Rak samb ka",
    writter: "Talwinder",
    url: "songs/Raksambka.mp3",
  },
  {
    img: "img/Sidhu.jpg",
    name: "Sidhu",
    writter: "Sidhu",
    url: "songs/Sidhu.mp3",
  },
];
// trending ka data
let trends = [
  {
    img: "img/Baqarar.jpg",
    name: "Baqarar",
    writter: "Talwinder",
    url: "songs/Baqarar.mp3",
  },
  {
    img: "img/Esliya.jpg",
    name: "Esliya",
    writter: "Talwinder",
    url: "songs/Esliya.mp3",
  },
  {
    img: "img/Gabro.jpg",
    name: "Ghaam",
    writter: "Talwinder",
    url: "songs/Ghaam.mp3",
  },
  {
    img: "img/Palpal.jpg",
    name: "Palpal",
    writter: "Talwinder",
    url: "songs/Palpal.mp3",
  },
  {
    img: "img/Sidhu.jpg",
    name: "Sidhu",
    writter: "Sidhu",
    url: "songs/Sidhu.mp3",
  },
];
// state (issong: true = paused)
let saved = [];
let playlist = [trends, mySongs, saved];
let issong = true;
let count = 0;
let activelist = 1;
let songurl = mySongs[count].url;
let audio = new Audio(songurl);

let playbox = document.querySelector(".playbox");
// play / pause
playsong.addEventListener("click", () => {
  if (issong === true) {
    audio.play();
    updatelist(playsong);
    boxicon();
    issong = false;
  } else {
    audio.pause();
    updatelist(playsong);
    boxicon();
    issong = true;
  }
});

// next
let nextplay = document.querySelector(".next");
nextplay.addEventListener("click", () => {
  songlogic(activelist, count + 1);
});

// previous
let previousplay = document.querySelector(".previous");
previousplay.addEventListener("click", () => {
  songlogic(activelist, count - 1);
});

// all song cards
let allsong = document.querySelector(".allsong");
mySongs.forEach((mySong) => {
  allsong.innerHTML += createallcard(mySong);
});

// save buttons
let savebtn = document.querySelectorAll(".savecard");
let list = document.querySelector(".list");

// sidebar mein gaana add
function createlist(data) {
  let li = document.createElement("li");
  li.setAttribute("class", "boxes");
  li.innerHTML =
    '<div class="box">' +
    '<div class="boximg">' +
    '<img src="svgs/Other/music.svg" alt="logo" />' +
    "<div>" +
    "<h2>" +
    data.name +
    "</h2>" +
    "<p>" +
    data.writter +
    "</p>" +
    "</div>" +
    "</div>" +
    "<div>" +
    '<img class="liplay" src="svgs/Other/play.svg" alt="play" />' +
    "</div>" +
    '<p class="delet" data-id="' +
    data.id +
    '">×</p>' +
    "</div>";
  list.appendChild(li);
}

// saved gaane wapis laao
function loaddata() {
  let savedsong = localStorage.getItem("mysong");
  if (savedsong) {
    saved = JSON.parse(savedsong);
    playlist[2] = saved;
    savecardlogic();
    saved.forEach((save) => {
      createlist(save);

      savebtn.forEach((btn) => {
        let carddetail = btn.closest(".allcard");
        let btnSongName = carddetail.querySelector("h2").innerText;

        if (btnSongName === save.name) {
          btn.src = save.src;
        }
      });
    });
  }
}

// heart: save / unsave
savedbtnlogic(savebtn);

// saved button function
function savedbtnlogic(button) {
  button.forEach((btn) => {
    let carddetail = btn.closest(".allcard");
    let songname = carddetail.querySelector("h2").innerText;
    let songwritter = carddetail.querySelector("p").innerText;

    btn.addEventListener("click", () => {
      btn.classList.remove("pop");
      void btn.offsetWidth;
      btn.classList.add("pop");
      if (btn.src.includes("save.svg")) {
        btn.src = "svgs/Other/saved.svg";

        let foundSong = mySongs.find(
          (s) => s.name === songname && s.writter === songwritter,
        );

        let listdata = {
          id: Date.now(),
          name: songname,
          writter: songwritter,
          url: foundSong.url,
          src: "svgs/Other/saved.svg",
        };

        let alreadysaved = saved.some(
          (s) => s.name === songname && s.writter === songwritter,
        );
        if (alreadysaved) return;

        saved.push(listdata);
        localStorage.setItem("mysong", JSON.stringify(saved));

        savecardlogic();
        createlist(listdata);
      } else {
        btn.src = "svgs/Other/save.svg";
        saved = saved.filter((save) => save.name !== songname);
        playlist[2] = saved;
        savecardlogic();
        localStorage.setItem("mysong", JSON.stringify(saved));

        document.querySelectorAll(".boxes").forEach((box) => {
          let cardname = box.querySelector("h2").innerText.trim();
          if (cardname === songname) {
            box.remove();
          }
        });
      }
    });
  });
}

// sidebar se delete
list.addEventListener("click", (e) => {
  if (e.target.classList.contains("delet")) {
    let todelete = Number(e.target.getAttribute("data-id"));

    let deletedSongName = e.target.closest("li").querySelector("h2").innerText;
    saved = saved.filter((save) => save.id !== todelete);
    playlist[2] = saved;
    savecardlogic();
    localStorage.setItem("mysong", JSON.stringify(saved));
    e.target.closest("li").remove();

    savebtn.forEach((btn) => {
      let carddetail = btn.closest(".allcard");
      let btnSongName = carddetail.querySelector("h2").innerText;

      if (btnSongName === deletedSongName) {
        btn.src = "svgs/Other/save.svg";
      }
    });
  }
});

loaddata();

// trending cards
let trendinglist = document.querySelector(".cardlist");
trends.forEach((trend) => {
  trendinglist.innerHTML += `                        <div class="card">
              <img class="songimg" src="${trend.img}" alt="" />
              <img class="playbtn" src="svgs/Other/playbtn.svg" alt="">
              <!-- //////// -->
              <div class="cardtext">
                <h2>${trend.name}</h2>
                <p>${trend.writter}</p>
              </div>
            </div>`;
});

// card click se play
document.querySelectorAll(".allcardlist").forEach((cardlist) => {
  cardlist.addEventListener("click", (e) => {
    let card =
      e.target.closest(".card") ||
      e.target.closest(".allcard") ||
      e.target.closest("li");

    if (
      !card ||
      e.target.classList.contains("delet") ||
      e.target.classList.contains("savecard") ||
      e.target.classList.contains("left")
    )
      return;

    let name = card.querySelector("h2")?.innerText.trim();
    let writter = card.querySelector("p")?.innerText.trim();

    let listindex = 1;
    if (cardlist.classList.contains("cardlist")) listindex = 0;
    if (cardlist.classList.contains("list")) listindex = 2;

    let index = playlist[listindex];

    let songindex = index.findIndex((song) => {
      return name === song.name && writter === song.writter;
    });

    if (songindex !== -1) {
      songlogic(listindex, songindex);
    }
  });
});

// gaana chalane ka main function
function songlogic(listindex, songindex) {
  let Lindex = playlist[listindex];
  if (Lindex.length === 0) return;
  if (songindex >= Lindex.length) {
    songindex = 0;
  }
  if (songindex < 0) {
    songindex = Lindex.length - 1;
  }
  audio.src = Lindex[songindex].url;
  audio.play().catch(() => {
    updatelist(playsong);
    boxicon();
    issong = true;
  });
  count = songindex;
  activelist = listindex;

  playsong.src = "svgs/Other/pause.svg";
  playbox.classList.remove("paused");
  issong = false;

  document.querySelectorAll(".liplay").forEach((play) => {
    play.src = "svgs/Other/play.svg";
  });

  boxicon();
  displayname();
  markplaying();

  let currentsong = {
    count: songindex,
    activelist: listindex,
    isPlaying: issong,
  };
  localStorage.setItem("lastsong", JSON.stringify(currentsong));
}

// li ka icon update
function boxicon() {
  if (!playlist[activelist][count]) return;

  let cardname = playlist[activelist][count].name;
  let cardwritter = playlist[activelist][count].writter;

  let boxes = document.querySelectorAll("li");
  boxes.forEach((box) => {
    box.classList.remove("liplaying");
    let name = box.querySelector("h2").innerText.trim();
    let writter = box.querySelector("p").innerText.trim();

    if (name === cardname && writter === cardwritter) {
      let boxicon = box.querySelector(".liplay");
      box.classList.add("liplaying");
      updatelist(boxicon);
    }
  });
}

// reload par aakhri gaana
function loadsong() {
  let songdata = localStorage.getItem("lastsong");

  if (!songdata) return;

  let song = JSON.parse(songdata);
  if (playlist[song.activelist].length === 0) return;

  count = song.count;
  activelist = song.activelist;
  issong = song.isPlaying;
  let savedstate = issong;
  songlogic(activelist, count);

  if (savedstate === true) {
    audio.pause();
    updatelist(playsong);
    boxicon();
    issong = true;
  }
}
loadsong();

// icon change function
function updatelist(boxicon) {
  document.body.classList.toggle("songpaused", audio.paused);
  if (audio.paused) {
    boxicon.src = "svgs/Other/play.svg";
    playbox.classList.add("paused");
  } else {
    boxicon.src = "svgs/Other/pause.svg";
    playbox.classList.remove("paused");
  }
}

// name ko play bar ma display karna
function displayname() {
  if (!playlist[activelist][count]) return;

  let songname = playlist[activelist][count].name;
  let songwritter = playlist[activelist][count].writter;

  document.querySelector(".sname").innerText = songname;
  document.querySelector(".wname").innerText = songwritter;
}

// card banana or use karna
function createallcard(song) {
  let icon = "svgs/Other/save.svg";
  if (saved.some((s) => s.name === song.name && s.writter === song.writter)) {
    icon = "svgs/Other/saved.svg";
  }
  return `<div class="allcard">
              <img class="allsongimg" src="${song.img}" alt="" />
              <!-- //////// -->
              <div class="allcardtext">
                <h2>${song.name}</h2>
                <p>${song.writter}</p>
              </div>
              <img class="savecard"
              src="${icon}" alt="save">
            </div>`;
}

// time seconds to mins
function formatTime(seconds) {
  let min = Math.floor(seconds / 60);
  let sec = Math.floor(seconds % 60);
  if (sec < 10) sec = "0" + sec;
  return `${min}:${sec}`;
}

// current time of song
let ctime = document.querySelector(".ctime");
audio.addEventListener("timeupdate", () => {
  ctime.innerText = formatTime(audio.currentTime);

  let timeper = (audio.currentTime / audio.duration) * 100;
  let dotmove = (document.querySelector(".dot").style.left = timeper + "%");
});

// total time of song
let ttime = document.querySelector(".ttime");
audio.addEventListener("loadedmetadata", () => {
  ttime.innerText = formatTime(audio.duration);
});

// song hatam hona sa next song
audio.addEventListener("ended", () => {
  songlogic(activelist, count + 1);
});

// seek in play bar
let playbar = document.querySelector(".playbar");
playbar.addEventListener("click", (e) => {
  if (isNaN(audio.duration)) return;

  let clickx = e.clientX;
  let dotmove = playbar.getBoundingClientRect();

  let cal = clickx - dotmove.left;
  cal = cal / dotmove.width;
  cal = cal * audio.duration;
  audio.currentTime = cal;
});

// page switch logic
let allcontent = document.querySelector(".allcontent");
let searchview = document.querySelector(".searchview");
let homeimg = document.querySelector(".homeimg");
let searchimg = document.querySelector(".searchimg");
let search = document.querySelector(".searchbar");
let resulttext = document.querySelector(".resulttext");

homeimg.addEventListener("click", () => {
  allcontent.style.display = "block";
  searchview.style.display = "none";
  search.value = "";
});
searchimg.addEventListener("click", () => {
  searchview.style.display = "block";
  allcontent.style.display = "none";
  resulttext.innerText = "Search Result";
});

let searchcard = document.querySelector(".searchcard");

search.addEventListener("input", () => {
  let inputtext = search.value.toLowerCase().trim();
  if (inputtext === "") {
    allcontent.style.display = "block";
    searchview.style.display = "none";
    return;
  } else {
    allcontent.style.display = "none";
    searchview.style.display = "block";
    resulttext.innerText = "";

    let result = mySongs.filter((song) => {
      return (
        song.name.toLowerCase().includes(inputtext) ||
        song.writter.toLowerCase().includes(inputtext)
      );
    });

    if (result.length === 0) {
      resulttext.innerText = "No Match Song";
    }

    searchcard.innerHTML = "";
    result.forEach((song) => {
      searchcard.innerHTML += createallcard(song);
    });
    savedbtnlogic(searchcard.querySelectorAll(".savecard"));
    markplaying();
  }
});

// save card ka logic yaha hai
function savecardlogic() {
  let savebtn = document.querySelectorAll(".savecard");
  savebtn.forEach((btn) => {
    let card = btn.closest(".allcard");
    let name = card.querySelector("h2").innerText.trim();
    let writter = card.querySelector("p").innerText.trim();

    if (saved.some((s) => s.name === name && s.writter === writter)) {
      btn.src = "svgs/Other/saved.svg";
    } else {
      btn.src = "svgs/Other/save.svg";
    }
  });
}

// chalte gaane ke card par dot lagana
function markplaying() {
  document.querySelectorAll(".music-dot").forEach((d) => d.remove());

  let song = playlist[activelist][count];
  if (!song) return;

  document.body.classList.toggle("songpaused", audio.paused);

  document.querySelectorAll(".card, .allcard").forEach((card) => {
    let name = card.querySelector("h2").innerText.trim();
    let writter = card.querySelector("p").innerText.trim();

    if (name === song.name && writter === song.writter) {
      card.insertAdjacentHTML("beforeend", '<div class="music-dot">♪</div>');
    }
  });
}
