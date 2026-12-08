import { Component, inject } from '@angular/core';
import { Servei1 } from '../ex9-1/servei1';

@Component({
  imports: [],
  selector: 'app-ex9-2',
  styleUrl: './ex9-2.css',
  templateUrl: './ex9-2.html',
})
export class Ex92 {
  private servei1 = inject(Servei1);

  ngAfterViewInit() {
    const text = this.servei1.getText();
    document.getElementById('text_mostrar')!.innerHTML = text;
  }
}
