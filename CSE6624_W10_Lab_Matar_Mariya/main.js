console.log("W10 lab loaded");
console.log("typeof 42 =>", typeof 42);
const billEl=document.getElementById("bill");
const tipEl=document.getElementById("tip");
const out=document.getElementById("out");
const btn=document.getElementById("btn");
btn.addEventListener("click", function () {
const bill=Number(billEl.value);
const tipPct=Number(tipEl.value);
if (Number.isNaN(bill) || Number.isNaN(tipPct)) {
out.textContent="Please enter valid numbers.";
return;
}
const tipAmount=bill*(tipPct / 100);
const total=bill+tipAmount;
out.textContent="Tip: "+tipAmount.toFixed(2)+"\nTotal: "+total.toFixed(2);
});
const g1El=document.getElementById("g1");
const g2El=document.getElementById("g2");
const g3El=document.getElementById("g3");
const avgBtn=document.getElementById("avg-btn");
const avgOut=document.getElementById("avg-out");
function average3(a, b, c) {
    return (a + b + c) / 3;
}
avgBtn.addEventListener('click', function() {
    avgOut.classList.remove("error");
    if (g1El.value.trim()===""||g2El.value.trim()===""||g3El.value.trim()==="") {
        avgOut.textContent="Error: input all three grades";
        avgOut.classList.add("error");
        return;
    }
    const grade1=Number(g1El.value);
    const grade2=Number(g2El.value);
    const grade3=Number(g3El.value);
    if (isNaN(grade1)||isNaN(grade2)||isNaN(grade3)) {
        avgOut.textContent="Error: input numbers";
        avgOut.classList.add("error");
        return;
    }
    if (grade1<0||grade2<0||grade3<0) {
        avgOut.textContent="Error: grades can't be negative";
        avgOut.classList.add("error");
    }
    const avg=average3(grade1,grade2,grade3);
    avgOut.textContent="Average Grade = "+avg.toFixed(2);
});