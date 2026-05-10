// import { Component } from '@angular/core';
// import { FormGroup, FormControl, Validators } from '@angular/forms';
// import { ArticleService } from '../../../articles/services/article.service';
// @Component({
//   selector: 'app-editor',
//   standalone: false,
//   templateUrl: './editor.component.html',
//   styleUrl: './editor.component.css',
// })
// export class EditorComponent {

//   constructor(private articleService: ArticleService) {}

//   isLoading = false;

//   myForm = new FormGroup({
//     title: new FormControl('', [Validators.required, Validators.minLength(3)]),
//     content: new FormControl('', [Validators.required, Validators.minLength(10)]),
//   });

//   onSubmit() {

//     if (this.myForm.invalid) {
//       this.myForm.markAllAsTouched();
//       return;
//     }

// const user = JSON.parse(localStorage.getItem('user')!);

// const article = {
//   title: this.myForm.value.title,
//   content: this.myForm.value.content,
//   authorId: user.id,
//   authorName: user.username
// };

//     this.isLoading = true;

//     this.articleService.createArticle(article).subscribe({

//       next: (res) => {
//         console.log('Article Created ', res);
//         this.myForm.reset();
//         this.isLoading = false;
//       },

//       error: (err) => {
//         console.log('Error creating article ', err);
//         this.isLoading = false;
//       }

//     });

//   }
// }

import { Component, OnInit } from '@angular/core';

import {
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-editor',
  standalone: false,
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.css'
})
export class EditorComponent implements OnInit {

  articleId: string | null = null;

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  myForm = new FormGroup({

    title: new FormControl('', [
      Validators.required
    ]),

    content: new FormControl('', [
      Validators.required
    ])

  });

  ngOnInit(): void {

    this.articleId =
      this.route.snapshot.paramMap.get('id');

    if (this.articleId) {

      this.authService
        .getArticleById(this.articleId)
        .subscribe({

          next: (article) => {

            this.myForm.patchValue({
              title: article.title,
              content: article.content
            });

          },

          error: (err) => {
            console.log(err);
          }

        });

    }

  }

  onSubmit() {

    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    const article = {

      title: this.myForm.value.title!,
      content: this.myForm.value.content!,
      authorId: user.id,
      authorName: user.username

    };

    // UPDATE
    if (this.articleId) {

      this.authService
        .updateArticle(this.articleId, article)
        .subscribe({

          next: () => {

            console.log('Updated ✅');

            this.router.navigate(['/articles']);

          },

          error: (err) => {
            console.log(err);
          }

        });

    }

    // CREATE
    else {

      this.authService
        .addArticle(article)
        .subscribe({

          next: () => {

            console.log('Created ✅');

            this.myForm.reset();

            this.router.navigate(['/articles']);

          },

          error: (err) => {
            console.log(err);
          }

        });

    }

  }

}