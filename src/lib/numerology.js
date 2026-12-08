export const numerologySystems = {
  chaldean: {
    label: "Chaldean",
    groups: ["AIJQY", "BKR", "CGLS", "DMT", "EHNX", "UVW", "OZ", "FP", ""],
  },
  pythagorean: {
    label: "Pythagorean",
    groups: ["AJS", "BKT", "CLU", "DMV", "ENW", "FOX", "GPY", "HQZ", "IR"],
  },
};

export const interpretations = {
  1: ["Independence and leadership", "Traditionally associated with initiative and the willingness to act independently."],
  2: ["Cooperation and balance", "Traditionally associated with diplomacy, partnership and a desire for balance."],
  3: ["Creativity and expression", "Traditionally associated with imagination, communication and creative expression."],
  4: ["Structure and discipline", "Traditionally associated with steady effort, planning and practical organization."],
  5: ["Freedom and exploration", "Traditionally associated with curiosity, variety and openness to change."],
  6: ["Harmony and responsibility", "Traditionally associated with caring for others and taking responsibility for shared commitments."],
  7: ["Reflection and knowledge", "Traditionally associated with inquiry, contemplation and the pursuit of understanding."],
  8: ["Ambition and organization", "Traditionally associated with setting goals and organizing resources to pursue them."],
  9: ["Compassion and service", "Traditionally associated with empathy, generosity and service to others."],
};

const masterNumbers = [11, 22, 33];
const emailPattern = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export function localDateString(date = new Date()) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function digitValues(text) {
  return Array.from(text, (character) => ({ character, value: Number(character) }));
}

function characterValues(text, system) {
  const groups = numerologySystems[system].groups;
  const characters = text.normalize("NFD").replace(/\p{Mark}/gu, "").match(/[A-Za-z0-9]/g) ?? [];

  return characters.map((character) => {
    const letter = character.toUpperCase();
    const value = /[0-9]/.test(letter) ? Number(letter) : groups.findIndex((group) => group.includes(letter)) + 1;
    return { character: letter, value };
  });
}

function sumValues(values) {
  return values.reduce((total, { value }) => total + value, 0);
}

function buildResult(label, values, system, startingNumber, sourceLabel = "Sum") {
  const steps = [];
  let root = startingNumber;
  let masterNumber = null;

  while (root >= 10) {
    if (system === "pythagorean" && masterNumbers.includes(root)) {
      masterNumber = root;
    }

    const digits = String(root).split("").map(Number);
    root = digits.reduce((sum, digit) => sum + digit, 0);
    steps.push({ digits, total: root });
  }

  return { label, values, compound: startingNumber, sourceLabel, steps, root, masterNumber };
}

function textResult(text, system) {
  const values = characterValues(text, system);
  if (values.length === 0) {
    return { error: "Enter at least one A–Z letter or digit." };
  }

  return { results: [buildResult("Root Number", values, system, sumValues(values))] };
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return false;

  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function calculateNumerology({ mode, system, inputs, today }) {
  const value = inputs[mode].trim();
  if (!value) return {};

  switch (mode) {
    case "name":
      return textResult(value, system);
    case "email": {
      const username = value.split("@")[0];
      if (value.length > 254 || username.length > 64 || !emailPattern.test(value)) {
        return { error: "Enter an email address like name@example.com." };
      }
      return textResult(username, system);
    }
    case "mobile": {
      const number = value.replace(/[\s().-]/g, "");
      if (!/^\d+$/.test(number)) {
        return { error: "Enter digits with optional spaces, parentheses, dots or hyphens. Use the separate field for a country code." };
      }

      const countryCode = inputs.countryCode.trim().replace(/^\+/, "");
      if (inputs.includeCountryCode && !/^[1-9]\d{0,2}$/.test(countryCode)) {
        return { error: "To include a country code, enter 1–3 digits starting with 1–9.", errorField: "countryCode" };
      }

      const digits = inputs.includeCountryCode ? countryCode + number : number;
      const values = digitValues(digits);
      return { results: [buildResult("Root Number", values, system, sumValues(values))] };
    }
    case "birthDate": {
      if (!validDate(value)) return { error: "Enter a valid date of birth." };
      if (value > (today ?? localDateString())) return { error: "Date of birth must be today or earlier." };

      const day = value.slice(-2);
      const allDigits = digitValues(value.replaceAll("-", ""));

      return {
        results: [
          buildResult("Birth Number (Mulank)", digitValues(day), system, Number(day), "Day of birth"),
          buildResult("Destiny Number (Bhagyank)", allDigits, system, sumValues(allDigits)),
        ],
      };
    }
  }
}
