import { Component, OnInit } from '@angular/core';
import { Itab } from '../../models/tab2';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.component.html',
  styleUrls: ['./tab2.component.scss']
})
export class Tab2Component implements OnInit {

  Selectedskill:string='BMW M4'

  tabsArr:Array<Itab> = [ 
  {
  tabTitle : 'BMW M4',
  frameWorkName : 'bmw m4',
  tabContent : `
    <strong>BMW M4</strong>
    <ul>
      <li>High performance sports car with twin-turbo engine</li>
      <li>Powerful acceleration (0-100 km/h in ~4 seconds)</li>
      <li>Luxury interior with advanced digital display</li>
      <li>Sporty design with aggressive front grille</li>
      <li>Perfect combination of speed and comfort</li>
    </ul>
  `
},
{
  tabTitle : 'Audi R8',
  frameWorkName : 'audi r8',
  tabContent : `
    <strong>Audi R8</strong>
    <ul>
      <li>V10 engine with extreme performance</li>
      <li>0-100 km/h in around 3.5 seconds</li>
      <li>Premium interior with virtual cockpit</li>
      <li>All-wheel drive (Quattro system)</li>
      <li>Stylish and aggressive sports design</li>
    </ul>
  `
},
{
  tabTitle : 'Lamborghini Huracan',
  frameWorkName : 'lamborghini huracan',
  tabContent : `
    <strong>Lamborghini Huracan</strong>
    <ul>
      <li>Supercar with naturally aspirated V10 engine</li>
      <li>Top speed over 300 km/h</li>
      <li>Iconic sharp and futuristic design</li>
      <li>Advanced driving modes for performance</li>
      <li>High-end luxury and racing feel</li>
    </ul>
  `
},
{
  tabTitle : 'Tesla Model S',
  frameWorkName : 'tesla model s',
  tabContent : `
    <strong>Tesla Model S</strong>
    <ul>
      <li>Fully electric luxury sedan</li>
      <li>Instant acceleration with electric motor</li>
      <li>Autopilot and advanced AI features</li>
      <li>Long battery range (500+ km)</li>
      <li>Minimalist interior with large touchscreen</li>
    </ul>
  `
},
{
  tabTitle : 'Mercedes AMG GT',
  frameWorkName : 'mercedes amg gt',
  tabContent : `
    <strong>Mercedes AMG GT</strong>
    <ul>
      <li>Luxury sports car with AMG performance</li>
      <li>Handcrafted V8 engine</li>
      <li>Premium interior with advanced tech</li>
      <li>Smooth handling with high speed stability</li>
      <li>Elegant and sporty design</li>
    </ul>
  `
}
  
]
  constructor() { }

  ngOnInit(): void {
  }
ontabchange(skill:string){
  this.Selectedskill=skill
}

}
