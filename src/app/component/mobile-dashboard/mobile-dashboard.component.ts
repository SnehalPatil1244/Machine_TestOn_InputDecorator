import { Component, OnInit } from '@angular/core';
import { MobileData } from 'src/app/consts/mobile';
import { IMobile } from 'src/app/models/mobile';

@Component({
  selector: 'app-mobile-dashboard',
  templateUrl: './mobile-dashboard.component.html',
  styleUrls: ['./mobile-dashboard.component.scss']
})
export class MobileDashboardComponent implements OnInit {
MobileArr !: Array<IMobile>
  constructor() { }

  ngOnInit(): void {
    this.MobileArr = MobileData
  }

}
