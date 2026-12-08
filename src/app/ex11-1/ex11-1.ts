import { Component } from '@angular/core';
import { Ex112 } from './ex11-2/ex11-2';

@Component({
  imports: [Ex112],
  selector: 'app-ex11-1',
  styleUrl: './ex11-1.css',
  templateUrl: './ex11-1.html',
})
export class Ex111 {
  text = 'Test test test 1 2 3 4';
}
