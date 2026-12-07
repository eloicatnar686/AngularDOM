import { Component, signal, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Ex1} from './ex1 i 2/ex1';
import {Ex4} from './ex4/ex4';
import {Ex5} from './ex5/ex5';
import {Ex6} from './ex6/ex6';
import {Ex7} from './ex7/ex7';
import { mostrarValorsSelect } from './funcions';

@Component({
  imports: [RouterOutlet, Ex1, Ex4, Ex5, Ex6, Ex7],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  protected readonly title = signal('AngularDOM');

  ngAfterViewInit(): void {
    mostrarValorsSelect('llista-ex8', 'resultat-ex8');
  }
}
