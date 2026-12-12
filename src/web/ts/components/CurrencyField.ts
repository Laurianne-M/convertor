type CurrencyFieldProps = {
  className: "base-currency" | "desired-currency";
  inputId: string;
  selectId: string;
};

export function CurrencyField({ className, inputId, selectId }: CurrencyFieldProps): HTMLElement {
  const field = document.createElement("div");
  field.className = className;

  const input = document.createElement("input");
  input.className = "amount";
  input.autocomplete = "off";
  input.placeholder = "Amount";
  input.type = "number";
  input.id = inputId;

  const select = document.createElement("select");
  select.className = "amount";
  select.id = selectId;

  field.append(input, select);
  return field;
}
