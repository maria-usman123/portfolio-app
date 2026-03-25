import { Component } from '@angular/core';

@Component({
  selector: 'app-citycard',
  imports: [],
  templateUrl: './citycard.html',
  styleUrl: './citycard.css',
})
export class CityCard {
  
  cityName: string = 'Edinburgh';
   imgurl: string = 'https://theplanetd.com/images/Best-Things-to-do-in-Edinburgh-Scotland.jpg';
  description: string = 'The capital city of Scotland.';
    citydetail: string = 'Famous for its castle, the Royal Mile, and the annual Fringe Festival.'; 
  }