import { Component, OnInit } from '@angular/core';
import { Itab } from '../../models/tab2';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.component.html',
  styleUrls: ['./tab4.component.scss']
})
export class Tab4Component implements OnInit {
Selectedskill:string='html'

tabsArr:Array<Itab> = [
  {
    tabTitle: 'HTML',
    frameWorkName: 'html',
    tabContent: `
      <li>Used to structure web pages</li>
      <li>Defines elements like headings, paragraphs</li>
      <li>Works with CSS and JavaScript</li>
      <li>Easy to learn and use</li>
      <li>Foundation of web development</li>
    `
  },
  {
    tabTitle: 'CSS',
    frameWorkName: 'css',
    tabContent: `
      <li>Used for styling web pages</li>
      <li>Controls layout, colors and fonts</li>
      <li>Makes websites responsive</li>
      <li>Supports animations and transitions</li>
      <li>Improves UI/UX design</li>
    `
  },
  {
    tabTitle: 'JavaScript',
    frameWorkName: 'javascript',
    tabContent: `
      <li>Used to make web pages interactive</li>
      <li>Handles events and user actions</li>
      <li>Works on client-side and server-side</li>
      <li>Supports dynamic content updates</li>
      <li>Core language of web development</li>
    `
  },
  {
    tabTitle: 'Angular',
    frameWorkName: 'angular',
    tabContent: `
      <li>Framework for building web applications</li>
      <li>Based on TypeScript</li>
      <li>Uses component-based architecture</li>
      <li>Supports two-way data binding</li>
      <li>Provides routing and services</li>
    `
  }
];
  
  constructor() { }

  ngOnInit(): void {
  }

}
