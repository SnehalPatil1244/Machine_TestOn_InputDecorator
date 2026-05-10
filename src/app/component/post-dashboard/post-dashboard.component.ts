import { Component, OnInit } from '@angular/core';
import { PostData } from 'src/app/consts/post';
import { IPost } from 'src/app/models/post';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  PostArr :Array<IPost> = []
  constructor() { }

  ngOnInit(): void {
    this.PostArr = PostData

  }
  

}
