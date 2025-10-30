// Select DOM
const loanAmountInput = document.getElementById("loanAmount");
const interestRateInput = document.getElementById("interestRate");
const loanTermInput = document.getElementById("loanTerm");
const calculateButton = document.getElementById("calculate");
const result = document.getElementById("result");

function calculateMonthlyPayment(principal, annualInterestRate, months) {
  // Konversi suku bunga tahunan ke suku bunga bulanan (desimal)
  const monthlyRate = annualInterestRate / 100 / 12;

  // Jika suku bunga 0% -> cicilan sama tiap bulan
  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  return emi;
}

// Format angka menjadi rupiah
function  formatRupiah(amount) {
  return "Rp" + Number(amount).toFixed(2);
}

// Validasi input
function validateInputs(principal, annualInterestRate, months) {
  if (!Number.isFinite(principal) || principal <= 0) {
    return "Isi jumlah pinjaman dengan angka lebih besar dari 0";
  }
  // bunga boleh 0 (nol persen)
  if (!Number.isFinite(annualInterestRate) || annualInterestRate < 0) {
    return "Isi bunga tahunan dengan angka 0 atau lebih";
  }
  if (!Number.isFinite(months) || months <= 0) {
    return "Isi jangka waktu dengan angka lebih besar dari 0.";
  }
  return null;
}

calculateButton.addEventListener("click", function () {
  const principal = parseFloat(loanAmountInput.value);
  const annualInterestRate = parseFloat(interestRateInput.value);
  const months = parseInt(loanTermInput.value);

  const error = validateInputs(principal, annualInterestRate, months);
  if (error) {
    result.textContent = error;
    return;
  }

  const monthlyPayment = calculateMonthlyPayment(
    principal,
    annualInterestRate,
    months
  );

  result.textContent = `Pinjaman Anda per bulan: ${formatRupiah(
    monthlyPayment
  )}`;
});


