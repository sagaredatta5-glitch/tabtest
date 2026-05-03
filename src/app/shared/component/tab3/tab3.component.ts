import { Component, OnInit } from '@angular/core';
import { NgClass } from "../../../../../node_modules/@angular/common/index";

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.component.html',
  styleUrls: ['./tab3.component.scss'],
})
export class Tab3Component implements OnInit {
Selectedskill:string='angular '

  constructor() { }

  ngOnInit(): void {
  }

  ontabchange(skill:string){
this.Selectedskill=skill
  }

}
