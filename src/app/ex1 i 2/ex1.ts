import {AfterViewInit, Component, OnInit} from '@angular/core';
import {yellowSubmarine} from "../funcions"

@Component({
  imports: [],
  selector: 'app-ex1',
  styleUrl: './ex1.css',
  templateUrl: './ex1.html',
})
export class Ex1 implements OnInit {
  url = document.URL

  ngOnInit() {
    let titol_amb_eti = document.getElementById('etiqueta')
    titol_amb_eti!.innerHTML = titol_amb_eti!.innerHTML.toUpperCase()


    // EX3 //
    yellowSubmarine("funcio")

    //
  }
}
