import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ToolbarComp} from '../../componets/toolbar.comp/toolbar.comp';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToolbarComp],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {
 
  protected readonly title = signal('YapoInc');
  
}
