export function yellowSubmarine(id: any){
  document.getElementById(id)!.style.backgroundColor = "yellow";
}

export function changeSize(id: any){
  document.getElementById(id)!.style.fontSize = "40px"
  alert("40px augmentats")
}

export function countWords(id:any){
  return document.getElementById(id)!.innerHTML.length;
}

export function mostrarValorsSelect(idSelect: any, idDiv: any): void {
  const select = document.getElementById(idSelect) as HTMLSelectElement | null;
  const div = document.getElementById(idDiv);

  if (!select || !div) {
    return;
  }

  const valors = Array.from(select.options).map((opcio) => opcio.value);
  div.textContent = valors.join(', ');
}
