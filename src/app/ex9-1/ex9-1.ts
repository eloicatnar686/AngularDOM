import { Component, inject } from '@angular/core';
import { Servei1 } from './servei1';

@Component({
  imports: [],
  selector: 'app-ex9-1',
  styleUrl: './ex9-1.css',
  templateUrl: './ex9-1.html',
})
export class Ex91 {
  private servei1 = inject(Servei1);

  llibre = this.servei1.getLlibre();

  ngAfterViewInit() {
    const text = document.getElementById('text_extr')!.innerHTML;
    this.servei1.setText(text);
  }
}
