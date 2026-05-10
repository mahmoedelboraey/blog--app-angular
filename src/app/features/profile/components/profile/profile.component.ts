import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ArticleService } from '../../../articles/services/article.service';
import { Article } from '../../../articles/models/article';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {

  username: string = '';

  articles: Article[] = [];

  userArticles: Article[] = [];

  constructor(
    private route: ActivatedRoute,
    private articleService: ArticleService
  ) {}

  ngOnInit(): void {

    this.username =
      this.route.snapshot.paramMap.get('username') || '';

    this.getUserArticles();

  }

  getUserArticles() {

    this.articleService.getArticles().subscribe({

      next: (res) => {

        this.articles = res;

        this.userArticles = this.articles.filter(

          article =>
            article.authorName?.toLowerCase() ===
            this.username.toLowerCase()

        );

      },

      error: (err) => {
        console.log(err);
      }

    });

  }

}