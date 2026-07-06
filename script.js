// Auftauchende Überschrift
let text = 'Urlaub mit Freunden!';
let i = 0;
let speed = 100;

function type(){
    if (i < text.length) {
        document.querySelector('.heading h1').textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
    }
}
type()


// 1 erstelle spion für #btn
const button = document.querySelector('.btn');
button.addEventListener('click', calculateAmount);

// 2 erstelle spion für den reset Knopf
const btnReset = document.querySelector(".btnReset");
btnReset.addEventListener("click", neuLaden);

// 2.1 erstelle eine funktion für das neuladen der seite durch reset Knopf
function neuLaden() {
    location.reload();
}

// 1.3 erstelle funktion für den #btn
function calculateAmount(){
    const flyBill = document.querySelector('.flyBill').value;
    const taxi = document.querySelector('.taxi').value;
    const hotel = document.querySelector('.hotel').value;
    const versorgung = document.querySelector('.versorgung').value;
    const numberOfPeople = document.querySelector('.numberOfPeople').value;

    const werte = [flyBill, taxi, hotel, versorgung, numberOfPeople];
    const ungueltig = werte.some(wert => wert === '' || isNaN(Number(wert)) || Number(wert) < 1);

    if (ungueltig){
        Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Please enter your information!',
            confirmButtonColor: 'rgb(11,47,79)',
        })
        return false;
    }

// formen für rechenwege für eine person
    let allBills = Number(flyBill) + Number(taxi) + Number(hotel) + Number(versorgung);
    let totalSum = allBills / Number(numberOfPeople);

// methode zu abrundung der Zahlen nach dem koma
allBills = allBills.toFixed(2);
totalSum = totalSum.toFixed(2);

// zeigt die Summe pro person an
    document.querySelector('#billPerPerson').textContent = totalSum;

// Ergebnis-Bereich erst jetzt einblenden
    document.querySelector('.textOne').hidden = false;
    document.querySelector('.smallContainer').hidden = false;
}