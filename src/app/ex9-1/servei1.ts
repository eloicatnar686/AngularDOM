import { Injectable } from '@angular/core';
import { Llibre } from '../Llibre/Llibre';

@Injectable({
  providedIn: 'root',
})
export class Servei1 {
  text = '';

  llibre = new Llibre('How to pass the infernal DAM course', ['Pain', 'Grind', 'Coffee']);

  setText(t: string) {
    this.text = t;
  }

  getText() {
    return this.text;
  }

  getLlibre() {
    return this.llibre;
  }
}
