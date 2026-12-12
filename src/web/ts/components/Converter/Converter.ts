import { CurrencyField } from "../CurrencyField/CurrencyField.js";
import { SwapButton } from "../SwapButton/SwapButton.js";

export function Converter(): HTMLElement {
  const conversionContainer = document.createElement("div");
  conversionContainer.className = "conversion-container";

  const converter = document.createElement("div");
  converter.className = "container";
  converter.append(
    CurrencyField({
      className: "base-currency",
      inputId: "amountFromFirstInput",
      selectId: "baseCurrency"
    }),
    SwapButton(),
    CurrencyField({
      className: "desired-currency",
      inputId: "amountFromSecondInput",
      selectId: "desiredCurrency"
    })
  );

  conversionContainer.appendChild(converter);
  return conversionContainer;
}
