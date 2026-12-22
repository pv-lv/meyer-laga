// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Close menu when clicking a link
document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

// Schnellofferte calculator (CHF)
const calcForm = document.getElementById('calcForm');
const priceDisplay = document.getElementById('priceDisplay');
const calcBreakdown = document.getElementById('calcBreakdown');
const areaInput = document.getElementById('area');

// Alle Preise stehen in preise.js und können dort angepasst werden.
const basePrices = window.PREISE.basis;
const accessMultipliers = window.PREISE.zugaenglichkeit;
const materialMultipliers = window.PREISE.material;

const projectNames = {
  neuanlage: 'Neuanlage Garten',
  terrasse: 'Terrasse',
  beet: 'Beete bepflanzen',
  rasen: 'Rasen verlegen',
  pflege: 'Gartenpflege (Jahresunterhalt)',
};

function chf(value) {
  return value.toLocaleString('de-CH') + ' CHF';
}

function calculate() {
  const projectType = document.getElementById('projectType').value;
  const area = parseFloat(areaInput.value) || 0;
  const access = document.getElementById('access').value;
  const material = document.getElementById('material').value;

  if (area <= 0) {
    priceDisplay.textContent = '— CHF';
    calcBreakdown.innerHTML = '';
    return;
  }

  const basePrice = basePrices[projectType] || 0;
  const accessMult = accessMultipliers[access] || 1;
  const materialMult = materialMultipliers[material] || 1;

  const subtotal = basePrice * area;
  const total = Math.round(subtotal * accessMult * materialMult);

  priceDisplay.textContent = chf(total);

  calcBreakdown.innerHTML = `
    <div><span>${projectNames[projectType]}</span><span>${chf(basePrice)} / m²</span></div>
    <div><span>Fläche</span><span>${area.toLocaleString('de-CH', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m²</span></div>
    <div><span>Zugänglichkeit</span><span>× ${accessMult.toLocaleString('de-CH')}</span></div>
    <div><span>Material</span><span>× ${materialMult.toLocaleString('de-CH')}</span></div>
    <div class="calc-total"><span>Geschätzt</span><span>${chf(total)}</span></div>
  `;
}

calcForm.addEventListener('submit', (e) => {
  e.preventDefault();
  calculate();
});

// Recalculate live on every change
['projectType', 'access', 'material', 'area'].forEach((id) => {
  document.getElementById(id).addEventListener('input', calculate);
});

// Booking form: open email program with prepared request
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('bookName').value.trim();
  const email = document.getElementById('bookEmail').value.trim();
  const phone = document.getElementById('bookPhone').value.trim();
  const date = document.getElementById('bookDate').value.split('-').reverse().join('.');
  const message = document.getElementById('bookMessage').value.trim();

  const subject = 'Anfrage Besichtigung – ' + name;
  const body = [
    'Name: ' + name,
    'E-Mail: ' + email,
    'Telefon: ' + (phone || '–'),
    'Wunschtermin: ' + date,
    '',
    'Nachricht:',
    (message || '–'),
  ].join('\n');

  window.location.href = 'mailto:fabian@meyer-laga.ch?subject=' +
    encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});