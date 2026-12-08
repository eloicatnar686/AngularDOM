import {Component, OnInit} from '@angular/core';
import {countWords} from '../funcions';

@Component({
  imports: [],
  selector: 'app-ex6',
  styleUrl: './ex6.css',
  templateUrl: './ex6.html',
})
export class Ex6{
  protected readonly countWords = countWords;
}


