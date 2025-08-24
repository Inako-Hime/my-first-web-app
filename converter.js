// ここからコードを書いてください
export function setupConverter() {
    const lengthUnit = [
      { name: "meter", base: 1 },
      { name: "kilometer", base: 1000 },
      { name: "centimeter", base: 0.01 },
      { name: "millimeter", base: 0.001 },
      { name: "inch", base: 0.0254 },
      { name: "foot", base: 0.3048 },
      { name: "yard", base: 0.9144 },
      { name: "mile", base: 1609.344 },
    ];
    const fromUnit = document.querySelector(".converter-from");
    const toUnit = document.querySelector(".converter-to");
    const converterForm = document.querySelector(".converter-form");
    const inputValue = document.querySelector(".converter-input");
    const result = document.querySelector(".converter-result");
    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    for (const unit of lengthUnit) {
        fromUnit.innerHTML += `<option value="${unit.base}">${unit.name}</option>`;
        toUnit.innerHTML += `<option value="${unit.base}">${unit.name}</option>`;
    }
    fromUnit.selectedIndex = 0;
    toUnit.selectedIndex = 1;

    function convert() {
        const value = parseFloat(inputValue.value);
        if (isNaN(value)) {
            result.textContent = "Please enter a valid number.";
            return;
        }

        const fromBase = parseFloat(fromUnit.value);
        const toBase = parseFloat(toUnit.value);
        const converted = (value * fromBase) / toBase;

        result.textContent = `${value} ${
            fromUnit.options[fromUnit.selectedIndex].text
        } = ${
            converted.toFixed(3)} ${toUnit.options[toUnit.selectedIndex].text
        }`;
    }

    converterForm.addEventListener("input", convert);
    convert();



}
