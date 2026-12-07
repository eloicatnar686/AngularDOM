import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import {Ex1} from './ex1 i 2/ex1';
// import {Ex4} from './ex4/ex4';
// import {Ex5} from './ex5/ex5';
// import {Ex6} from './ex6/ex6';
// import {Ex7} from './ex7/ex7';
import { llistaValors } from './funcions';

@Component({
  // imports: [RouterOutlet, Ex1, Ex4, Ex5, Ex6, Ex7]
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('AngularDOM');
  ngOnInit(): void {
    llistaValors();
  }
}

