function openWeb(){

let pin =
document.getElementById("pin").value;


if(pin=="27032026"){

document.getElementById("lock").style.display="none";

document.getElementById("main").style.display="block";


typeLetter();


}

else{

document.getElementById("wrong").innerHTML=
"coba lagi 🤍";

}

}



function catMessage(){

let text=[

"aku punya hadiah kecil buat kamu 🐱",

"semoga hari kamu selalu penuh hal baik",

"jangan lupa jaga diri ya",

"aku senang kamu ada"

];


let random =
text[Math.floor(Math.random()*text.length)];


document.getElementById("message")
.innerHTML=random;

}



function typeLetter(){


let text=

`Nuraisyah,

Selamat ulang tahun 🤍

Aku tidak janji semuanya selalu sempurna,
tapi aku ingin terus belajar menjadi seseorang
yang bisa membuat kamu merasa dihargai.

Terima kasih sudah hadir dengan cara kamu sendiri.

Tetap jadi Nuraisyah yang aku kenal,
yang punya hati baik,
yang selalu punya cerita kecil yang membuat aku senyum.

Aku harap di umur yang baru ini,
kamu selalu diberi kesehatan,
dimudahkan dalam setiap langkah,
dan selalu ingat untuk menjaga diri.

Jangan lupa makan yang cukup,
istirahat,
dan tetap dekat dengan Allah.

Terima kasih sudah menjadi bagian dari cerita aku.

Aku sayang kamu ❤️`;



let i=0;

let interval=setInterval(()=>{

document.getElementById("letterText")
.innerHTML += text[i];

i++;

if(i>=text.length)
clearInterval(interval);


},50);


}



function love(){

document.getElementById("heart")
.style.display="block";


document.getElementById("heart")
.innerHTML="❤️❤️❤️";


}
