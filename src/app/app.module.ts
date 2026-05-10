import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { MovieCardComponent } from './component/movie-card/movie-card.component';
import { MovieDashboardComponent } from './component/movie-dashboard/movie-dashboard.component';
import { PostDashboardComponent } from './component/post-dashboard/post-dashboard.component';
import { PostCardComponent } from './component/post-card/post-card.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MobileDashboardComponent } from './component/mobile-dashboard/mobile-dashboard.component';
import { MobileCardComponent } from './component/mobile-card/mobile-card.component';

@NgModule({
  declarations: [
    AppComponent,
    MovieDashboardComponent,
    MovieCardComponent,
    PostDashboardComponent,
    PostCardComponent,
    MobileDashboardComponent,
    MobileCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
