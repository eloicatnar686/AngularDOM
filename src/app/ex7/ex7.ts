import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ex7',
  styleUrl: './ex7.css',
  templateUrl: './ex7.html',
})
export class Ex7 {
  constructor() {

  }

  ngOnInit() {
    this.afegirImatge()
  }


  afegirImatge() {

    let imatge = document.createElement("img");

    imatge.src = "https://www.shutterstock.com/shutterstock/videos/10501574/thumb/12.jpg?ip=x480";

    document.getElementById("main")?.appendChild(imatge);
  }

}


