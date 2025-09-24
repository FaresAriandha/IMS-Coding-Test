const namaDebitur = document.getElementById("name");
const merekMobil = document.getElementById("merek");
const inputOtr = document.getElementById("harga_otr");
const inputDP = document.getElementById("harga_dp");
const inputWaktu = document.getElementById("jangka");
const btnHitung = document.getElementById("btn-hitung");
const boxHasilHitung = document.getElementById("hasilHitung");

inputOtr.addEventListener("input", (e) => {
	// Ambil hanya digit dari value (buang Rp, titik, koma, spasi, huruf)
	const numericString = e.target.value.replace(/[^0-9]/g, "");

	if (!numericString) {
		e.target.value = "";
		return;
	}

	let hargaRupiahOTR = parsingRupiahFormat(numericString);
	e.target.value = hargaRupiahOTR;
});

inputDP.addEventListener("input", (e) => {
	// Ambil hanya digit dari value (buang Rp, titik, koma, spasi, huruf)
	const numericString = e.target.value.replace(/[^0-9]/g, "");

	if (!numericString) {
		e.target.value = "";
		e.target.nextElementSibling.textContent = `Ketik nominal % DP Debitur`;
		return;
	}

	let hargaDP = parseInt((e.target.value * getNumericValue(inputOtr)) / 100);
	let hargaRupiahDP = parsingRupiahFormat(hargaDP);
	e.target.nextElementSibling.textContent = `Harga DP = ${hargaRupiahDP}`;
});

btnHitung.addEventListener("click", (e) => {
	let hargaOtr = getNumericValue(inputOtr);
	let hargaDp = parseInt((inputDP.value * getNumericValue(inputOtr)) / 100);
	let jangkaWaktu = parseInt(inputWaktu.value);

	if (hargaOtr <= 0 || hargaDp <= 0 || jangkaWaktu <= 0) {
		alert("Harap isi dengan baik!");
		return;
	}

	const hasilAkhir = perhitunganAngsuran(hargaOtr, hargaDp, jangkaWaktu);

	if (boxHasilHitung.classList.contains("flex")) {
		boxHasilHitung.classList.remove("flex");
	}
	if (boxHasilHitung.classList.contains("hidden")) {
		boxHasilHitung.classList.remove("hidden");
	}

	boxHasilHitung.classList.add("flex");

	boxHasilHitung.querySelector("p").textContent = hasilAkhir;
});

// Fungsi pembantu: ambil nilai numerik murni (dalam rupiah)
function getNumericValue(input) {
	const v = input.value.replace(/[^0-9]/g, "");
	return v ? parseInt(v, 10) : 0;
}

function parsingRupiahFormat(numericString) {
	// Ubah menjadi number (Integer)
	const number = parseInt(numericString, 10);

	// Format ke Rupiah tanpa desimal, contohnya: "Rp 100.000"
	return number.toLocaleString("id-ID", {
		style: "currency",
		currency: "IDR",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	});
}

function perhitunganAngsuran(hargaOTR = 0, hargaDP = 0, JangkaWaktu = 0) {
	let interest = 0;
	let pokokUtang = hargaOTR - hargaDP;

	if (JangkaWaktu <= 12) {
		interest = 0.12;
	} else if (JangkaWaktu > 12 && JangkaWaktu <= 24) {
		interest = 0.14;
	} else {
		interest = 0.165;
	}

	hasilHitungAngsuran = Math.round(
		(pokokUtang + pokokUtang * interest) / JangkaWaktu
	);

	hasilAkhir = hasilHitungAngsuran.toLocaleString("id-ID", {
		style: "currency",
		currency: "IDR",
		minimumFractionDigits: 0,
		maximumFractionDigits: 0,
	});

	return hasilAkhir;
}
