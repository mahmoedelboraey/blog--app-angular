import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Article } from '../models/article';
@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) {}
  getArticles() {
    return this.http.get<Article[]>(
      `${this.apiUrl}/articles`
    );
  }
  createArticle(article: any) {
  return this.http.post(`${this.apiUrl}/articles`, article);
}

  deleteArticle(id: string) {
    return this.http.delete(
      `${this.apiUrl}/articles/${id}`
    );
  }

  updateArticle(id: string, article: Article) {
    return this.http.put<Article>(
      `${this.apiUrl}/articles/${id}`,
      article
    );
  }
 
  getArticleById(id: string) {
  return this.http.get<Article>(`${this.apiUrl}/articles/${id}`);
}

}