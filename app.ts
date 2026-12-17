interface Zaznam {
  jmeno: string;
  kilometry: number;
  litry: number;
  spotreba: number;
}

const zaznamy: Zaznam[] = [];

const formular = document.querySelector<HTMLFormElement>("#spotreba-form")!;
const jmenoInput = document.querySelector<HTMLInputElement>("#jmeno")!;
const kilometryInput = document.querySelector<HTMLInputElement>("#kilometry")!;
const litryInput = document.querySelector<HTMLInputElement>("#litry")!;
const stav = document.querySelector<HTMLParagraphElement>("#stav")!;
const pocet = document.querySelector<HTMLParagraphElement>("#pocet")!;
const prazdne = document.querySelector<HTMLParagraphElement>("#prazdne")!;
const tabulkaOblast = document.querySelector<HTMLDivElement>("#tabulka-oblast")!;
const radky = document.querySelector<HTMLTableSectionElement>("#radky")!;
const razeni = document.querySelector<HTMLSelectElement>("#razeni")!;
const vymazat = document.querySelector<HTMLButtonElement>("#vymazat")!;

function ohodnotit(spotreba: number): string {
  if (spotreba <= 5) return "Velmi úsporná";
  if (spotreba <= 7) return "Běžná";
  if (spotreba <= 9) return "Vyšší";
  return "Vysoká";
}

function vykreslit(): void {
  const serazene = [...zaznamy];
  switch (razeni.value) {
    case "spotreba-vzestupne":
      serazene.sort((a, b) => a.spotreba - b.spotreba);
      break;
    case "spotreba-sestupne":
      serazene.sort((a, b) => b.spotreba - a.spotreba);
      break;
    case "kilometry":
      serazene.sort((a, b) => a.kilometry - b.kilometry);
      break;
    case "jmeno":
      serazene.sort((a, b) => a.jmeno.localeCompare(b.jmeno, "cs"));
      break;
  }

  radky.replaceChildren();
  serazene.forEach((zaznam, index) => {
    const radek = document.createElement("tr");
    const hodnoty = [
      String(index + 1),
      zaznam.jmeno,
      `${zaznam.kilometry.toLocaleString("cs-CZ")} km`,
      `${zaznam.litry.toLocaleString("cs-CZ")} l`,
      `${zaznam.spotreba.toLocaleString("cs-CZ", { maximumFractionDigits: 2 })} l / 100 km`,
      ohodnotit(zaznam.spotreba)
    ];
    hodnoty.forEach((hodnota) => {
      const bunka = document.createElement("td");
      bunka.textContent = hodnota;
      radek.appendChild(bunka);
    });
    radky.appendChild(radek);
  });

  const pocetZaznamu = zaznamy.length;
  pocet.textContent = `${pocetZaznamu} ${pocetZaznamu === 1 ? "záznam" : pocetZaznamu >= 2 && pocetZaznamu <= 4 ? "záznamy" : "záznamů"}`;
  prazdne.hidden = pocetZaznamu > 0;
  tabulkaOblast.hidden = pocetZaznamu === 0;
}

formular.addEventListener("submit", (udalost: SubmitEvent) => {
  udalost.preventDefault();

  const jmeno = jmenoInput.value.trim();
  const kilometry = Number(kilometryInput.value);
  const litry = Number(litryInput.value);

  if (!jmeno) {
    stav.textContent = "Zadejte jméno řidiče.";
    jmenoInput.focus();
    return;
  }
  if (!Number.isFinite(kilometry) || !Number.isFinite(litry) || kilometry <= 0 || litry <= 0) {
    stav.textContent = "Zadejte kladnou hodnotu kilometrů i spotřebovaného paliva.";
    return;
  }

  const spotreba = (litry / kilometry) * 100;
  zaznamy.push({ jmeno, kilometry, litry, spotreba });
  stav.textContent = `Hotovo! Průměrná spotřeba řidiče ${jmeno} je ${spotreba.toLocaleString("cs-CZ", { maximumFractionDigits: 2 })} l / 100 km (${ohodnotit(spotreba)}).`;
  formular.reset();
  vykreslit();
  jmenoInput.focus();
});

razeni.addEventListener("change", vykreslit);

vymazat.addEventListener("click", () => {
  zaznamy.length = 0;
  vykreslit();
  stav.textContent = "Všechny záznamy byly vymazány.";
});

vykreslit();
