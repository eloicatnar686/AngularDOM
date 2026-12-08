import {Component, OnInit} from '@angular/core';
import {changeSize} from '../funcions';

@Component({
  imports: [],
  selector: 'app-ex4',
  styleUrl: './ex4.css',
  templateUrl: './ex4.html',
})
export class Ex4 implements OnInit{

  ngOnInit(){
  }

  protected readonly changeSize = changeSize;
}
