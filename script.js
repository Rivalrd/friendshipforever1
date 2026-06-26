function openInvitation(){

document.getElementById("cover")
.style.display="none";

document.getElementById("content")
.style.display="block";

document.getElementById("musik")
.play();

}

const music = document.getElementById("musik");

function openInvitation(){

  document.getElementById("cover").style.display = "none";
  document.getElementById("content").style.display = "block";

  music.volume = 0;

  music.play();

  let fade = setInterval(() => {

      if(music.volume < 0.8){
          music.volume += 0.05;
      }else{
          clearInterval(fade);
      }

  },200);

}

const params =
new URLSearchParams(window.location.search);

const nama =
params.get("to");

if(nama){

  document.getElementById("waButton").href =
"https://wa.me/6285182308577?text=" +
encodeURIComponent(
"Assalamu'alaikum, saya " +
(nama || "Tamu") +
". Saya mengonfirmasi kehadiran pada acara The Night Of Friendship. Terima kasih."
);

}

const targetDate =
new Date("December 12, 2026 19:00:00").getTime();

setInterval(()=>{

const now =
new Date().getTime();

const distance =
targetDate - now;

const days =
Math.floor(distance/(1000*60*60*24));

const hours =
Math.floor(
(distance%(1000*60*60*24))
/
(1000*60*60)
);

const minutes =
Math.floor(
(distance%(1000*60*60))
/
(1000*60)
);

const seconds =
Math.floor(
(distance%(1000*60))
/
1000
);

document.getElementById("days")
.innerHTML = days;

document.getElementById("hours")
.innerHTML = hours;

document.getElementById("minutes")
.innerHTML = minutes;

document.getElementById("seconds")
.innerHTML = seconds;

},1000);

tsParticles.load("tsparticles",{

particles:{

number:{
value:50
},

color:{
value:"#d4af37"
},

move:{
enable:true,
speed:1
},

size:{
value:2
}

}

});