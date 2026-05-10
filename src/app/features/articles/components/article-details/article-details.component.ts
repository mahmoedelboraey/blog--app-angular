import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Article } from '../../models/article';
import { ArticleService } from '../../services/article.service';
@Component({
  selector: 'app-article-details',
  templateUrl: './article-details.component.html',
  styleUrl: './article-details.component.css',
  standalone: false,
})
export class ArticleDetailsComponent implements OnInit {

  article!: Article;
  constructor(
    private route: ActivatedRoute,
    private authService: ArticleService
  ) {}
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.authService.getArticleById(id).subscribe({
        next: (data) => {
          this.article = data;
        },
        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}