// import { Component, OnInit } from '@angular/core';

// import { Article } from '../../models/article';

// import { ArticleService } from '../../services/article.service';

// @Component({
//   selector: 'app-article',
//   standalone: false,
//   templateUrl: './article.component.html',
//   styleUrl: './article.component.css',
// })
// export class ArticleComponent implements OnInit {
//   articles: Article[] = [];
//   isLoading: boolean = false;
//   errorMessage: string = '';
//   constructor(private articleService: ArticleService) {}
//   ngOnInit(): void {
//     this.getArticles();
//   }
//   getArticles() {
//     this.isLoading = true;
//     this.articleService.getArticles().subscribe({
//       next: (res) => {
//         this.articles = res;
//         console.log(res);
//         this.isLoading = false;
//       },
//       error: (err) => {
//         this.errorMessage = 'Failed to load articles';
//         this.isLoading = false;
//         console.log(err);
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article';

@Component({
  selector: 'app-article',
  standalone: false,
  templateUrl: './article.component.html',
  styleUrl: './article.component.css'
})
export class ArticleComponent implements OnInit {
  filteredArticles: Article[] = [];

  searchTerm: string = '';

  articles: Article[] = [];

  currentUser: any = null;

  constructor(private articleService: ArticleService) {}

  ngOnInit(): void {

    const user = localStorage.getItem('user');

    if(user){
      this.currentUser = JSON.parse(user);
    }

    this.getArticles();
  }

  getArticles() {

    this.articleService.getArticles().subscribe({

      next: (res) => {

        this.articles = res;
        this.filteredArticles = res;

        console.log(res);
      },

      error: (err) => {
        console.log(err);
      }

    });

  }
  searchArticles() {

  const term = this.searchTerm.toLowerCase();

  this.filteredArticles = this.articles.filter(article =>

    article.title.toLowerCase().includes(term) ||

    article.authorName?.toLowerCase().includes(term)

  );

}

  deleteArticle(id: string | undefined) {

    if(!id) return;

    const confirmDelete = confirm('Are you sure ?');

    if(confirmDelete){

      this.articleService.deleteArticle(id).subscribe({

        next: () => {

          this.articles = this.articles.filter(
            article => article.id !== id
          );

          console.log('Deleted Successfully');
        },

        error: (err) => {
          console.log(err);
        }

      });

    }

  }

  isOwner(article: Article): boolean {

    return this.currentUser?.username === article.authorName;
  }

}