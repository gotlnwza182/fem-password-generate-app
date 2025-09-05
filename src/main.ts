const charLength = document.getElementById(
  "charLength"
) as HTMLInputElement | null;
const charLengthText = document.getElementById(
  "charLengthText"
) as HTMLElement | null;
const checkboxs = document.querySelectorAll(
  'input[type="checkbox"]'
) as NodeListOf<Element> | null;
const generate = document.getElementById("generate") as HTMLElement | null;
const genPassword = document.getElementById(
  "genPassword"
) as HTMLElement | null;
const copyBtn = document.getElementById("copyBtn") as HTMLElement | null;
const passwordLevel = document
  .getElementById("level")
  ?.querySelectorAll("div") as NodeListOf<Element>;
const textLevel = document.getElementById("levelText") as HTMLElement;
const copyText = document.getElementById("copyText") as HTMLElement;

console.log(textLevel.innerText);

let selectedOptions: string[] = [];
let length: number = 0;

const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = '!@#$%^&*()_+-=[]{}|;:",.<>/?';

function updatecharLength(el: HTMLInputElement) {
  const min = Number(el.min) || 0;
  const max = Number(el.max) || 20;
  const val: number = ((Number(el.value) - min) / (max - min)) * 100;
  el.style.background = `linear-gradient(to right, #A4FFAF ${val}%, #18171f ${val}%)`;
  if (charLengthText) {
    charLengthText.innerText = el.value;
  }
  length = Number(el.value);
}

if (charLength) {
  updatecharLength(charLength);
  charLength.addEventListener("input", (e: Event) => {
    const target = e.target as HTMLInputElement;
    updatecharLength(target);
  });
}

const handleChecked = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const value: string = target.value;

  if (!value) return;

  if (target.checked) {
    if (!selectedOptions.includes(value)) {
      selectedOptions.push(value);
    }
  } else {
    const index = selectedOptions.indexOf(value);
    if (index > -1) {
      selectedOptions.splice(index, 1);
    }
  }
};

if (checkboxs) {
  checkboxs.forEach((check) => {
    check.addEventListener("input", handleChecked);
  });
}

function randomCharacter(charset: string) {
  const randomIndex: number = Math.floor(Math.random() * charset.length);
  return charset.charAt(randomIndex);
}

const generatePassword = () => {
  let generatedPassword: string = "";
  copyText.classList.add("hidden");

  if (selectedOptions.length === 0) return;

  for (let i: number = 0; i < length; i++) {
    const field: number = Math.floor(Math.random() * selectedOptions.length);
    // console.log(field);

    // console.log(selectedOptions[field]);
    switch (selectedOptions[field]) {
      case "upper":
        generatedPassword += randomCharacter(uppercaseLetters);
        break;
      case "lower":
        generatedPassword += randomCharacter(lowercaseLetters);
        break;
      case "numbers":
        generatedPassword += randomCharacter(numbers);
        break;
      case "symbols":
        generatedPassword += randomCharacter(symbols);
        break;
      default:
        break;
    }
  }

  if (length < 5) {
    textLevel.innerText = "weak";
    for (let i = 0; i < 1; i++) {
      passwordLevel[i].classList.add("bg-yellow-300", "border-yellow-300");
    }
  } else if (length < 9) {
    textLevel.innerText = "good";
    for (let i = 0; i < 2; i++) {
      passwordLevel[i].classList.add("bg-yellow-300", "border-yellow-300");
    }
  } else if (length < 12) {
    textLevel.innerText = "medium";
    for (let i = 0; i < 3; i++) {
      passwordLevel[i].classList.add("bg-yellow-300", "border-yellow-300");
    }
  } else if (length >= 12) {
    textLevel.innerText = "strong";
    for (let i = 0; i < 4; i++) {
      passwordLevel[i].classList.add("bg-yellow-300", "border-yellow-300");
    }
  }

  if (genPassword) {
    genPassword.innerText = generatedPassword;
    genPassword.classList.add("text-white");
  }
};

if (copyBtn) {
  copyBtn.addEventListener("click", () => {
    if (genPassword) {
      const copyTxt: string = genPassword.innerText;
      navigator.clipboard
        .writeText(copyTxt)
        .then(() => {
          console.log("Text copied to clipboard successfully.");
          copyText.classList.remove("hidden");
        })
        .catch((err) => {
          console.log("Failed to copy text:", err);
        });
    }
  });
}

if (generate) {
  generate.addEventListener("click", generatePassword);
}
