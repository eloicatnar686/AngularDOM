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

export function llistaValors(){
  let desplegable= document.getElementById("desplegableEx8")!;
  let opcions= desplegable.getElementsByTagName("option")!;
  let div= document.getElementById("resultatEx8")!;
  for (let i = 0; i < opcions.length; i++) {
    div.innerHTML += opcions[i].innerHTML + '<br>';
  }
}
