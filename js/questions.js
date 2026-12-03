/* ================================================================
   DATA SOAL — questions.js
   Bank soal HTML & PHP untuk quiz "Petualangan Kode".
   ================================================================ */

'use strict';

const questions = [
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat tautan (hyperlink) ke halaman lain adalah...",
    options: ["A. &lt;link&gt;", "B. &lt;a&gt;", "C. &lt;href&gt;", "D. &lt;url&gt;", "E. &lt;nav&gt;"],
    answer: 1
  },
  {
    category: "HTML",
    text: "Atribut yang digunakan untuk menentukan tujuan URL pada tag &lt;a&gt; adalah...",
    options: ["A. src", "B. link", "C. href", "D. url", "E. target"],
    answer: 2
  },
  {
    category: "HTML",
    text: "Tag HTML mana yang digunakan untuk menampilkan gambar?",
    options: ["A. &lt;picture&gt;", "B. &lt;image&gt;", "C. &lt;photo&gt;", "D. &lt;img&gt;", "E. &lt;figure&gt;"],
    answer: 3
  },
  {
    category: "HTML",
    text: "Elemen HTML yang digunakan untuk membuat daftar tidak berurutan (unordered list) adalah...",
    options: ["A. &lt;ol&gt;", "B. &lt;dl&gt;", "C. &lt;list&gt;", "D. &lt;ul&gt;", "E. &lt;li&gt;"],
    answer: 3
  },
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat tabel adalah...",
    options: ["A. &lt;tab&gt;", "B. &lt;td&gt;", "C. &lt;table&gt;", "D. &lt;tr&gt;", "E. &lt;grid&gt;"],
    answer: 2
  },
  {
    category: "HTML",
    text: "Atribut pada tag &lt;img&gt; yang berfungsi sebagai teks alternatif jika gambar tidak dapat ditampilkan adalah...",
    options: ["A. title", "B. caption", "C. desc", "D. name", "E. alt"],
    answer: 4
  },
  {
    category: "HTML",
    text: "Elemen HTML yang merupakan wadah dari semua elemen lainnya dan langsung di dalam &lt;html&gt; adalah...",
    options: ["A. &lt;main&gt;", "B. &lt;head&gt; dan &lt;body&gt;", "C. &lt;header&gt; dan &lt;footer&gt;", "D. &lt;section&gt;", "E. &lt;div&gt;"],
    answer: 1
  },
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat form input tipe password adalah...",
    options: ["A. &lt;input type='hidden'&gt;", "B. &lt;input type='text'&gt;", "C. &lt;input type='password'&gt;", "D. &lt;password&gt;", "E. &lt;input type='secret'&gt;"],
    answer: 2
  },
  {
    category: "HTML",
    text: "Untuk membuat judul terbesar di HTML, tag yang digunakan adalah...",
    options: ["A. &lt;heading&gt;", "B. &lt;h6&gt;", "C. &lt;bold&gt;", "D. &lt;h1&gt;", "E. &lt;title&gt;"],
    answer: 3
  },
  {
    category: "HTML",
    text: "Tag HTML yang digunakan untuk membuat area teks multi-baris (textarea) adalah...",
    options: ["A. &lt;input type='multiline'&gt;", "B. &lt;textbox&gt;", "C. &lt;textarea&gt;", "D. &lt;input type='textarea'&gt;", "E. &lt;text&gt;"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Cara yang benar untuk mendeklarasikan variabel di PHP adalah...",
    options: ["A. var nama = 'Andi';", "B. $nama = 'Andi';", "C. let nama = 'Andi';", "D. dim nama = 'Andi';", "E. string nama = 'Andi';"],
    answer: 1
  },
  {
    category: "PHP",
    text: "Fungsi PHP yang digunakan untuk menampilkan output ke browser adalah...",
    options: ["A. print_line()", "B. output()", "C. display()", "D. console.log()", "E. echo"],
    answer: 4
  },
  {
    category: "PHP",
    text: "Simbol yang digunakan untuk mengawali dan mengakhiri blok kode PHP adalah...",
    options: ["A. &lt;php&gt; ... &lt;/php&gt;", "B. [php] ... [/php]", "C. &lt;?php ... ?&gt;", "D. {php} ... {/php}", "E. /* php */ ... /* end */"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Cara yang benar untuk membuat komentar satu baris di PHP adalah...",
    options: ["A. /* komentar */", "B. &lt;!-- komentar --&gt;", "C. # komentar atau // komentar", "D. -- komentar", "E. ** komentar **"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Operator yang digunakan untuk menggabungkan (concatenate) dua string di PHP adalah...",
    options: ["A. +", "B. &amp;", "C. ,", "D. ++", "E. ."],
    answer: 4
  },
  {
    category: "PHP",
    text: "Fungsi PHP yang digunakan untuk mengetahui panjang sebuah string adalah...",
    options: ["A. count()", "B. size()", "C. strlen()", "D. length()", "E. str_len()"],
    answer: 2
  },
  {
    category: "PHP",
    text: "Cara yang benar untuk membuat array di PHP adalah...",
    options: ["A. $arr = {1, 2, 3};", "B. $arr = [1, 2, 3]; atau $arr = array(1, 2, 3);", "C. $arr = (1, 2, 3);", "D. array $arr = [1, 2, 3];", "E. $arr = &lt;1, 2, 3&gt;;"],
    answer: 1
  },
  {
    category: "PHP",
    text: "Superglobal PHP yang digunakan untuk mengambil data dari form menggunakan metode POST adalah...",
    options: ["A. $_REQUEST", "B. $_GET", "C. $_FORM", "D. $_POST", "E. $_INPUT"],
    answer: 3
  },
  {
    category: "PHP",
    text: "Struktur kondisional yang tepat di PHP untuk memeriksa beberapa kondisi adalah...",
    options: ["A. if ... elif ... else", "B. if ... elseif ... else", "C. if ... else if ... end", "D. when ... then ... otherwise", "E. check ... case ... default"],
    answer: 1
  },
  {
    category: "PHP",
    text: "Fungsi PHP yang digunakan untuk mengarahkan (redirect) pengguna ke halaman lain adalah...",
    options: ["A. redirect()", "B. go()", "C. location()", "D. move_to()", "E. header('Location: url')"],
    answer: 4
  }
];
