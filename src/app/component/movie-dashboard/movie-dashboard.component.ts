import { Component, Input, OnInit } from '@angular/core';
import { MovieData } from 'src/app/consts/moviemodal';
import { IMovie } from 'src/app/models/moviemodal';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
MovieArr : Array<IMovie>= []

  constructor() { }

  ngOnInit(): void {
    this.MovieArr = MovieData
  }
  

}
