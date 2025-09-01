import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly ficha = signal(283);
  protected readonly programa = signal('ADSO');
  protected readonly NOMBRE = signal('Julian Gordillo');
  protected readonly jornada = signal('Diurna');
  protected readonly telefono = signal(3127370811);
  protected readonly foto = signal('assets/usr.png');
}
