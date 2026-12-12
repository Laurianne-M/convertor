export function SwapButton(): HTMLElement {
  const row = document.createElement("div");
  row.className = "swap-row";

  const button = document.createElement("div");
  button.className = "swap-btn";

  const icon = document.createElement("span");
  icon.className = "material-icons";
  icon.textContent = "swap_vert";

  button.appendChild(icon);
  row.appendChild(button);
  return row;
}
