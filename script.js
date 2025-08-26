const questions = [
    {
        question: "1. Pak Budi adalah seorang pedagang sayur. Setiap pagi, ia pergi ke pasar untuk membeli sayur dari petani. Pak Budi selalu memilih sayuran yang segar. Setelah itu, ia menjualnya di tokonya. Apa pekerjaan Pak Budi?",
        options: ["A. Petani", "B. Pedagang", "C. Peternak", "D. Nelayan"],
        answer: "B. Pedagang"
    },
    {
        question: "2. Pada hari Minggu, Rina dan keluarganya pergi ke kebun binatang. Mereka melihat berbagai hewan, seperti gajah, harimau, dan monyet. Rina sangat senang bisa melihat monyet yang bergelantungan di pohon. Hewan apa yang paling disukai Rina?",
        options: ["A. Gajah", "B. Harimau", "C. Monyet", "D. Harimau dan monyet"],
        answer: "C. Monyet"
    },
    {
        question: "3. Matahari terbit dari timur dan terbenam di barat. Pohon-pohon terlihat bergoyang saat angin bertiup kencang. Langit berwarna biru cerah dengan awan-awan putih. Teks tersebut menggambarkan keadaan saat...",
        options: ["A. Malam hari", "B. Sore hari", "C. Pagi atau siang hari", "D. Senja"],
        answer: "C. Pagi atau siang hari"
    },
    {
        question: "4. Setiap anak wajib menghormati orang tua dan guru. Kita harus mendengarkan nasihat mereka dan tidak boleh membantah. Tindakan yang menunjukkan sikap hormat adalah...",
        options: ["A. Berbicara dengan nada tinggi", "B. Membentak orang tua saat dinasihati", "C. Membantah perintah guru", "D. Menundukkan kepala saat lewat di depan guru"],
        answer: "D. Menundukkan kepala saat lewat di depan guru"
    },
    {
        question: "5. Susu mengandung banyak kalsium. Kalsium sangat baik untuk pertumbuhan tulang dan gigi. Untuk mendapatkan tulang dan gigi yang kuat, kita harus rajin minum...",
        options: ["A. Air", "B. Jus", "C. Susu", "D. Teh"],
        answer: "C. Susu"
    },
    {
        question: "6. Tono pergi ke sekolah naik sepeda. Jarak rumahnya ke sekolah 2 kilometer. Karena Tono rajin mengayuh, ia hanya membutuhkan waktu 10 menit. Berapa lama Tono naik sepeda dari rumah ke sekolah?",
        options: ["A. 2 jam", "B. 10 menit", "C. 2 menit", "D. 10 jam"],
        answer: "B. 10 menit"
    },
    {
        question: "7. Padi di sawah menguning. Para petani mulai bersiap untuk panen. Mereka menggunakan sabit untuk memotong tangkai padi. Setelah itu, padi dijemur hingga kering. Setelah kering, padi akan menjadi...",
        options: ["A. Beras", "B. Jagung", "C. Gandum", "D. Kacang"],
        answer: "A. Beras"
    },
    {
        question: "8. Lampu lalu lintas memiliki tiga warna, yaitu merah, kuning, dan hijau. Lampu merah artinya berhenti, kuning artinya berhati-hati, dan hijau artinya berjalan. Jika lampu berwarna merah, apa yang harus dilakukan pengendara?",
        options: ["A. Berjalan", "B. Berhenti", "C. Berhati-hati", "D. Balik arah"],
        answer: "B. Berhenti"
    },
    {
        question: "9. Indonesia adalah negara yang kaya akan budaya. Terdapat berbagai suku, bahasa, dan rumah adat. Contoh rumah adat dari Sumatera Barat adalah...",
        options: ["A. Joglo", "B. Honai", "C. Gadang", "D. Tongkonan"],
        answer: "C. Gadang"
    },
    {
        question: "10. Jika hari ini adalah hari Senin, maka besok adalah hari...",
        options: ["A. Minggu", "B. Selasa", "C. Rabu", "D. Kamis"],
        answer: "B. Selasa"
    },
    {
        question: "11. Bunga mawar memiliki duri pada batangnya. Duri berfungsi untuk melindungi diri dari pemangsa. Duri pada batang mawar berfungsi sebagai...",
        options: ["A. Alat penyerapan air", "B. Alat perlindungan diri", "C. Alat perkembangbiakan", "D. Alat pernapasan"],
        answer: "B. Alat perlindungan diri"
    },
    {
        question: "12. Ani sedang sakit demam. Ibu memberikannya obat dan menyuruhnya beristirahat di kamar. Jika Ani ingin cepat sembuh, ia harus...",
        options: ["A. Bermain di luar", "B. Minum obat dan beristirahat", "C. Minum es", "D. Makan makanan pedas"],
        answer: "B. Minum obat dan beristirahat"
    },
    {
        question: "13. Kucing adalah hewan peliharaan yang lucu. Ia suka bermain dan mengeong. Kucing makan ikan dan nasi. Jika kucing lapar, ia akan...",
        options: ["A. Tidur", "B. Mengeong", "C. Bermain", "D. Diam"],
        answer: "B. Mengeong"
    },
    {
        question: "14. Pak Eko adalah seorang guru di SD Harapan Bangsa. Ia mengajar mata pelajaran IPA. Saat mengajar, Pak Eko selalu sabar dan ramah. Ia menjelaskan materi dengan cara yang mudah dimengerti. Siapa yang diajar oleh Pak Eko?",
        options: ["A. Siswa SD Harapan Bangsa", "B. Orang tua siswa", "C. Kepala sekolah", "D. Guru lain"],
        answer: "A. Siswa SD Harapan Bangsa"
    },
    {
        question: "15. Di hutan, ada banyak pohon dan hewan liar. Hutan berperan sebagai paru-paru dunia karena menghasilkan banyak...",
        options: ["A. Karbon dioksida", "B. Oksigen", "C. Polusi", "D. Tanah"],
        answer: "B. Oksigen"
    },
    {
        question: "16. Setelah bermain bola, Budi merasa haus. Ia mengambil air minum dari lemari es dan menghabiskannya. Mengapa Budi minum air?",
        options: ["A. Karena ia merasa lapar", "B. Karena ia merasa haus", "C. Karena ia merasa kedinginan", "D. Karena ia ingin tidur"],
        answer: "B. Karena ia merasa haus"
    },
    {
        question: "17. Pohon mangga berbuah lebat. Buah mangga yang matang rasanya manis. Sedangkan yang masih mentah rasanya...",
        options: ["A. Manis", "B. Asam", "C. Pahit", "D. Hambar"],
        answer: "B. Asam"
    },
    {
        question: "18. Alat tulis yang digunakan untuk menghapus tulisan pensil adalah...",
        options: ["A. Pulpen", "B. Spidol", "C. Penghapus", "D. Rautan"],
        answer: "C. Penghapus"
    },
    {
        question: "19. Bendera Indonesia terdiri dari dua warna, yaitu merah dan putih. Merah artinya berani dan putih artinya suci. Warna apa yang melambangkan keberanian?",
        options: ["A. Merah", "B. Putih", "C. Merah dan putih", "D. Biru"],
        answer: "A. Merah"
    },
    {
        question: "20. Jari tangan ada lima. Jari kaki juga ada lima. Berapa jumlah jari tangan dan kaki jika digabungkan?",
        options: ["A. 5", "B. 10", "C. 15", "D. 20"],
        answer: "B. 10"
    },
    {
        question: "21. Ikan bernapas menggunakan...",
        options: ["A. Paru-paru", "B. Insang", "C. Kulit", "D. Hidung"],
        answer: "B. Insang"
    },
    {
        question: "22. Pada hari libur, Siti membantu ibunya mencuci piring. Ia mencuci piring dengan sabun dan air, lalu membilasnya hingga bersih. Pekerjaan apa yang dilakukan Siti?",
        options: ["A. Memasak", "B. Mencuci piring", "C. Menyapu", "D. Mengepel"],
        answer: "B. Mencuci piring"
    },
    {
        question: "23. Jika 1 jam = 60 menit, maka 2 jam = ... menit.",
        options: ["A. 60", "B. 100", "C. 120", "D. 200"],
        answer: "C. 120"
    },
    {
        question: "24. Ayah membeli 10 buah apel. Ibu memakan 2 buah apel. Berapa sisa apel yang dimiliki Ayah?",
        options: ["A. 2", "B. 8", "C. 10", "D. 12"],
        answer: "B. 8"
    },
    {
        question: "25. Mata berfungsi untuk melihat. Telinga berfungsi untuk...",
        options: ["A. Merasa", "B. Mencium", "C. Mendengar", "D. Berjalan"],
        answer: "C. Mendengar"
    },
    {
        question: "26. Berapa hasil dari 150 + 75?",
        options: ["A. 200", "B. 225", "C. 250", "D. 275"],
        answer: "B. 225"
    },
    {
        question: "27. Hasil dari 250 - 80 adalah...",
        options: ["A. 150", "B. 160", "C. 170", "D. 180"],
        answer: "C. 170"
    },
    {
        question: "28. Hasil perkalian 12 x 5 adalah...",
        options: ["A. 50", "B. 60", "C. 70", "D. 80"],
        answer: "B. 60"
    },
    {
        question: "29. Hasil pembagian 100 : 4 adalah...",
        options: ["A. 15", "B. 20", "C. 25", "D. 30"],
        answer: "C. 25"
    },
    {
        question: "30. Ada 20 buah jeruk. Jeruk-jeruk tersebut akan dimasukkan ke dalam 4 keranjang dengan jumlah yang sama. Berapa jumlah jeruk di setiap keranjang?",
        options: ["A. 4", "B. 5", "C. 6", "D. 7"],
        answer: "B. 5"
    },
    {
        question: "31. Pak Agus memiliki 3 kandang ayam. Setiap kandang berisi 15 ekor ayam. Berapa total ayam Pak Agus?",
        options: ["A. 18", "B. 30", "C. 45", "D. 60"],
        answer: "C. 45"
    },
    {
        question: "32. Berapa hasil dari 1/2 + 1/2?",
        options: ["A. 1/4", "B. 1", "C. 2/4", "D. 1/2"],
        answer: "B. 1"
    },
    {
        question: "33. Angka 578 jika dibulatkan ke puluhan terdekat menjadi...",
        options: ["A. 500", "B. 570", "C. 580", "D. 600"],
        answer: "C. 580"
    },
    {
        question: "34. Sebuah pensil harganya Rp2.500. Jika Budi membeli 3 pensil, berapa total uang yang harus ia bayar?",
        options: ["A. Rp5.000", "B. Rp6.500", "C. Rp7.500", "D. Rp8.000"],
        answer: "C. Rp7.500"
    },
    {
        question: "35. Di sebuah kelas ada 30 siswa. 12 siswa adalah laki-laki. Berapa banyak siswa perempuan?",
        options: ["A. 12", "B. 15", "C. 18", "D. 20"],
        answer: "C. 18"
    },
    {
        question: "36. Suhu ruangan adalah 25°C. Suhu air es adalah 5°C. Berapa selisih suhu keduanya?",
        options: ["A. 5°C", "B. 15°C", "C. 20°C", "D. 30°C"],
        answer: "C. 20°C"
    },
    {
        question: "37. Berapa hasil dari 25% dari 200?",
        options: ["A. 25", "B. 50", "C. 75", "D. 100"],
        answer: "B. 50"
    },
    {
        question: "38. Jarak dari rumah ke sekolah adalah 3 kilometer. Berapa meter jarak tersebut?",
        options: ["A. 300 meter", "B. 3.000 meter", "C. 30.000 meter", "D. 300.000 meter"],
        answer: "B. 3.000 meter"
    },
    {
        question: "39. Sebuah kue dipotong menjadi 8 bagian sama besar. Dina memakan 3 bagian. Berapa sisa kue yang ada?",
        options: ["A. 3/8", "B. 5/8", "C. 1/2", "D. 8/8"],
        answer: "B. 5/8"
    },
    {
        question: "40. Berapa hasil dari 20 x (5 + 3)?",
        options: ["A. 80", "B. 100", "C. 120", "D. 160"],
        answer: "D. 160"
    },
    {
        question: "41. Di dalam kantong ada 4 bola merah, 6 bola biru, dan 5 bola hijau. Berapa total bola di dalam kantong?",
        options: ["A. 10", "B. 11", "C. 15", "D. 16"],
        answer: "C. 15"
    },
    {
        question: "42. Urutkan bilangan berikut dari yang terkecil: 8, 4, 12, 6.",
        options: ["A. 4, 6, 8, 12", "B. 12, 8, 6, 4", "C. 4, 8, 6, 12", "D. 6, 4, 8, 12"],
        answer: "A. 4, 6, 8, 12"
    },
    {
        question: "43. Sebuah persegi memiliki sisi sepanjang 5 cm. Berapa luasnya?",
        options: ["A. 10 cm²", "B. 15 cm²", "C. 20 cm²", "D. 25 cm²"],
        answer: "D. 25 cm²"
    },
    {
        question: "44. Berapa hasil dari 2,5 + 1,5?",
        options: ["A. 3,0", "B. 3,5", "C. 4,0", "D. 4,5"],
        answer: "C. 4,0"
    },
    {
        question: "45. Sebuah botol berisi 1 liter air. Jika air tersebut digunakan 200 ml, berapa sisa air di botol?",
        options: ["A. 200 ml", "B. 500 ml", "C. 700 ml", "D. 800 ml"],
        answer: "D. 800 ml"
    },
    {
        question: "46. Bentuk pecahan dari 0,5 adalah...",
        options: ["A. 1/5", "B. 1/2", "C. 5/100", "D. 1/10"],
        answer: "B. 1/2"
    },
    {
        question: "47. Sebuah toko menjual 125 pensil pada hari Senin dan 150 pensil pada hari Selasa. Berapa total pensil yang terjual selama dua hari?",
        options: ["A. 250", "B. 275", "C. 300", "D. 325"],
        answer: "B. 275"
    },
    {
        question: "48. Berapa hasil dari 10 + 2 x 3?",
        options: ["A. 16", "B. 26", "C. 36", "D. 60"],
        answer: "A. 16"
    },
    {
        question: "49. Sebuah lingkaran memiliki jari-jari 7 cm. Berapa diameternya?",
        options: ["A. 7 cm", "B. 10 cm", "C. 14 cm", "D. 21 cm"],
        answer: "C. 14 cm"
    },
    {
        question: "50. Berapa jumlah sudut pada bangun datar segitiga?",
        options: ["A. 2", "B. 3", "C. 4", "D. 5"],
        answer: "B. 3"
    }
];

let username = '';
let shuffledIndices = [];
let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);
let timerInterval;

const nameInputPage = document.getElementById('name-input-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');

const startBtn = document.getElementById('start-btn');
const usernameInput = document.getElementById('username');
const displayUsername = document.getElementById('display-username');
const resultUsername = document.getElementById('result-username');

const questionCount = document.getElementById('question-count');
const timerDisplay = document.getElementById('timer');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const questionNavPanel = document.getElementById('question-nav-panel');

const scoreSpan = document.getElementById('score');
const correctAnswersSpan = document.getElementById('correct-answers');
const incorrectAnswersSpan = document.getElementById('incorrect-answers');
const unansweredAnswersSpan = document.getElementById('unanswered-answers');
const feedbackContainer = document.getElementById('feedback-container');
const toggleFeedbackBtn = document.getElementById('toggle-feedback-btn');
const restartBtn = document.getElementById('restart-btn');

// Fungsi untuk mengacak array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Fungsi untuk memulai ujian
function startQuiz() {
    username = usernameInput.value.trim();
    if (username === '') {
        alert('Nama tidak boleh kosong!');
        return;
    }

    nameInputPage.style.display = 'none';
    quizPage.style.display = 'block';
    resultPage.style.display = 'none';

    // Tampilkan nama pengguna
    displayUsername.textContent = username;

    // Buat array indeks dan acak
    shuffledIndices = Array.from({length: questions.length}, (_, i) => i);
    shuffleArray(shuffledIndices);

    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);

    // Mulai timer (25 menit)
    startTimer(60 * 60);
    loadQuestion();
    createQuestionNavPanel();
}

// Fungsi untuk memuat soal
function loadQuestion() {
    const originalIndex = shuffledIndices[currentQuestionIndex];
    const currentQuestion = questions[originalIndex];

    questionCount.textContent = `Soal ${currentQuestionIndex + 1}/${questions.length}`;
    
    // Hapus nomor di awal teks soal
    const questionWithoutNumber = currentQuestion.question.substring(currentQuestion.question.indexOf('.') + 2);
    questionText.textContent = questionWithoutNumber;
    
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach(option => {
        const optionBtn = document.createElement('button');
        optionBtn.textContent = option;
        optionBtn.classList.add('option');
        if (userAnswers[originalIndex] === option) {
            optionBtn.classList.add('selected');
        }
        optionBtn.addEventListener('click', () => selectOption(option, optionBtn, originalIndex));
        optionsContainer.appendChild(optionBtn);
    });

    // Perbarui status tombol navigasi
    prevBtn.disabled = currentQuestionIndex === 0;

    // Perbarui status tombol navigasi panel
    updateQuestionNavPanel();
}

// Fungsi untuk memilih jawaban
function selectOption(selectedOption, button, originalIndex) {
    // Hapus class 'selected' dari semua opsi di soal ini
    document.querySelectorAll('#options-container .option').forEach(btn => {
        btn.classList.remove('selected');
    });
    // Tambahkan class 'selected' pada tombol yang baru dipilih
    button.classList.add('selected');
    userAnswers[originalIndex] = selectedOption;

    // Perbarui status tombol di panel navigasi
    updateQuestionNavPanel();
}

// Fungsi untuk membuat panel navigasi soal
function createQuestionNavPanel() {
    questionNavPanel.innerHTML = '';
    for (let i = 0; i < questions.length; i++) {
        const navBtn = document.createElement('button');
        navBtn.textContent = i + 1;
        navBtn.classList.add('question-nav-btn');
        navBtn.addEventListener('click', () => {
            currentQuestionIndex = i;
            loadQuestion();
        });
        questionNavPanel.appendChild(navBtn);
    }
    updateQuestionNavPanel();
}

// Fungsi untuk memperbarui panel navigasi soal
function updateQuestionNavPanel() {
    const navButtons = document.querySelectorAll('.question-nav-btn');
    navButtons.forEach((btn, i) => {
        const originalIndex = shuffledIndices[i];
        btn.classList.remove('current', 'answered');

        if (i === currentQuestionIndex) {
            btn.classList.add('current');
        }
        if (userAnswers[originalIndex] !== null) {
            btn.classList.add('answered');
        }
    });
}

// Fungsi untuk memulai timer
function startTimer(duration) {
    let timer = duration;
    timerInterval = setInterval(() => {
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        timerDisplay.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (--timer < 0) {
            clearInterval(timerInterval);
            showResult(); // Otomatis selesai jika waktu habis
        }
    }, 1000);
}

// Fungsi untuk menampilkan hasil
function showResult() {
    clearInterval(timerInterval);
    
    let correctCount = 0;
    let answeredCount = 0;
    
    questions.forEach((q, index) => {
        if (userAnswers[index] !== null) {
            answeredCount++;
            if (userAnswers[index] === q.answer) {
                correctCount++;
            }
        }
    });

    const incorrectCount = answeredCount - correctCount;
    const unansweredCount = questions.length - answeredCount;

    quizPage.style.display = 'none';
    resultPage.style.display = 'block';
    
    resultUsername.textContent = username;
    scoreSpan.textContent = correctCount;
    correctAnswersSpan.textContent = correctCount;
    incorrectAnswersSpan.textContent = incorrectCount;
    unansweredAnswersSpan.textContent = unansweredCount;
}

// Fungsi untuk menampilkan/menyembunyikan rincian jawaban
function toggleFeedback() {
    const feedbackContainerStyle = feedbackContainer.style;
    if (feedbackContainerStyle.display === 'none' || feedbackContainerStyle.display === '') {
        feedbackContainerStyle.display = 'block';
        toggleFeedbackBtn.textContent = 'Sembunyikan Rincian Jawaban';
        showFeedbackContent();
    } else {
        feedbackContainerStyle.display = 'none';
        toggleFeedbackBtn.textContent = 'Tampilkan Rincian Jawaban';
    }
}

// Fungsi untuk membuat konten feedback
function showFeedbackContent() {
    feedbackContainer.innerHTML = '';
    questions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === q.answer;

        const feedbackItem = document.createElement('div');
        feedbackItem.classList.add('feedback-item', isCorrect ? 'correct' : 'incorrect');

        let feedbackHtml = `
            <p class="question-text-feedback">${q.question}</p>
            <p><strong>Jawaban Anda:</strong> <span class="user-answer">${userAnswer || 'Tidak dijawab'}</span></p>
            <p><strong>Jawaban Benar:</strong> <span class="correct-answer">${q.answer}</span></p>
        `;
        
        feedbackItem.innerHTML = feedbackHtml;
        feedbackContainer.appendChild(feedbackItem);
    });
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
});
prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
});
submitBtn.addEventListener('click', showResult);
restartBtn.addEventListener('click', () => {
    window.location.reload(); // Cara sederhana untuk mengulang dari awal
});
toggleFeedbackBtn.addEventListener('click', toggleFeedback);

// Jalankan aplikasi pertama kali
document.addEventListener('DOMContentLoaded', () => {
    nameInputPage.style.display = 'flex';
    quizPage.style.display = 'none';
    resultPage.style.display = 'none';
});