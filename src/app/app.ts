import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserProfile } from './user-profile/user-profile';
import { CityCard } from './citycard/citycard';
import { LayoutModule } from './layout/layout-module';
import { GreetingCard } from './greeting-card/greeting-card';
import { CommonModule } from '@angular/common';
interface people
{
name:string;
city:string;
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,UserProfile,CityCard,LayoutModule,GreetingCard,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  
})
export class App {
  people: people[]=[
    {name: 'Harry',city:"London"},
    {name:"Beth",city:"Bristol"},
    {name:'John',city:"LOndon"},
  ];
  protected readonly title = signal('portfolio-app');

}
