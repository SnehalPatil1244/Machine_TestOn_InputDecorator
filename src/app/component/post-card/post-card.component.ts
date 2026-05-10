import { Component, Input, OnInit } from '@angular/core';
import { IPost } from 'src/app/models/post';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() PostData !: IPost
  constructor() { }

  ngOnInit(): void {
  }

}
