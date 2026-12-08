import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ex11-2',
  styleUrl: './ex11-2.css',
  templateUrl: './ex11-2.html',
})
export class Ex112 {
  @Input() text = '';
}
