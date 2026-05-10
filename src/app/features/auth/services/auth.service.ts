// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { environment } from '../../../../environments/environment';
// import { User } from '../models/user';

// @Injectable({
//   providedIn: 'root',
// })
// export class AuthService {

//   private apiUrl = environment.apiUrl;

//   constructor(private http: HttpClient) {}
//   register(user: User) {
//     return this.http.post<User>(`${this.apiUrl}/users`, user);
//   }

//   // Login
//   login(email: string, password: string) {
//     return this.http.get<User[]>(
//       `${this.apiUrl}/users?email=${email}&password=${password}`
//     );
//   }
//   checkEmailExists(email: string) {
//   return this.http.get<any[]>(
//     `${this.apiUrl}/users?email=${email}`
//   );
// }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

import { User } from '../models/user';
import { Article } from '../../articles/models/article';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ================= USER =================

  register(user: User) {
    return this.http.post<User>(
      `${this.apiUrl}/users`,
      user
    );
  }

  login(email: string, password: string) {

    return this.http.get<User[]>(
      `${this.apiUrl}/users?email=${email}&password=${password}`
    );

  }

  checkEmailExists(email: string) {

    return this.http.get<User[]>(
      `${this.apiUrl}/users?email=${email}`
    );

  }

  // ================= ARTICLES =================

  getArticles() {

    return this.http.get<Article[]>(
      `${this.apiUrl}/articles`
    );

  }

  getArticleById(id: string) {

    return this.http.get<Article>(
      `${this.apiUrl}/articles/${id}`
    );

  }

  addArticle(article: Article) {

    return this.http.post<Article>(
      `${this.apiUrl}/articles`,
      article
    );

  }

  updateArticle(id: string, article: any) {

    return this.http.put(
      `${this.apiUrl}/articles/${id}`,
      article
    );

  }

  deleteArticle(id: string) {

    return this.http.delete(
      `${this.apiUrl}/articles/${id}`
    );

  }

}