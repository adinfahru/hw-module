// Ambil elemen dan properti
document.querySelectorAll("p");

// Ambil simbol pemain 1
document.getElementById("p1-symbol").textContent;

// Hitung jumlah kotak di papan
document.querySelectorAll(".square").length;
document.querySelectorAll("#board .square").length;
document.getElementById("board").children.length;

// Ambil judul
document.querySelector("h2").textContent;
document.getElementsByTagName("h2")[0]?.textContent;
document.querySelector("h2").innerHTML;

// Ubah nama pemain
document.getElementById("p1-name").textContent = "Fahru";
document.getElementById("p2-name").textContent = "Theo";

// Ubah judul
document.querySelector("h2").textContent = "A game you know and love";

// Swap simbol pemain
const a = document.getElementById("p1-symbol").textContent;
document.getElementById("p1-symbol").textContent = document.getElementById("p2-symbol").textContent;
document.getElementById("p2-symbol").textContent = a;

const p1 = document.getElementById("p1-symbol");
const p2 = document.getElementById("p2-symbol");   
const t = p1.textContent;
p1.textContent = p2.textContent;
p2.textContent = t;


// tambahin lastname ke nama pemain
document.getElementById('p1-name').append(' Fahru');

const p1 = document.getElementById('p1-name');
p1.textContent + ' Fahru';

// dapatkan huruf pertama dari judul halaman
document.title[9] // T di posisi 9
document.title.indexOf('T') // cari posisi T

document.querySelector('h1').textContent[0];

// cek apakah judul halaman mengandung kata JavaScript
document.title.includes('JavaScript');

// ubah judul "Tic Tac Toe" menjadi kapital semua
document.querySelector('h1').textContent.toUpperCase()

let h1 = document.querySelector('h1');
h1.textContent = h1.textContent.toUpperCase()
console.log(h1.textContent);



// ====== PART 2 =======

const divide = (a, b) => a / b;
divide(6, 2);

const whispered = (str) => console.log(str.toLowerCase());
whispered("HELLO WORLD");

const whisper = (str) => str.toLowerCase();
whisper("HELLO WORLD");

const shorterThan = (arr1, arr2) => arr1.length < arr2.length;
shorterThan([1,2], [3,4,5]);

const shorterThan2 = (arr1, arr2) => {
    if (arr1.length < arr2.length) return arr1;
    if (arr2.length < arr1.length) return arr2;
    return "Sama panjang";
}

shorterThan2([1,2], [3,4,5]);
shorterThan2([1,2,3,4], [5,6]);
shorterThan2([1,2,3], [4,5,6]);