// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';

// import { LoginComponent } from './features/auth/pages/login/login.component';
// import { RegisterComponent } from './features/auth/pages/register/register.component';
// import { ArticleComponent } from './features/articles/components/article/article.component';
// import { authGuard } from './core/guards/auth.guard';
// import { EditorComponent } from './features/editor/components/editor/editor.component';
// import { ArticleDetailsComponent } from './features/articles/components/article-details/article-details.component';

// const routes: Routes = [
//   {
//     path: 'login',
//     component: LoginComponent
//   },
//   {
//     path: 'register',
//     component: RegisterComponent
//   },
//    {
//   path: 'articles',
//   component: ArticleComponent,
  
// },
//  {
//     path: 'article/:id',
//     component: ArticleDetailsComponent
//   },
// {
// path: 'editor',
// component: EditorComponent,
// canActivate: [authGuard]
// },
//   {
//     path: '',
//     redirectTo: 'login',
//     pathMatch: 'full'
//   },
 

// ];

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule]
// })

// export class AppRoutingModule {}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './features/auth/pages/login/login.component';
import { RegisterComponent } from './features/auth/pages/register/register.component';

import { ArticleComponent } from './features/articles/components/article/article.component';

import { EditorComponent } from './features/editor/components/editor/editor.component';

import { ArticleDetailsComponent } from './features/articles/components/article-details/article-details.component';

import { authGuard } from './core/guards/auth.guard';
import { ProfileComponent } from './features/profile/components/profile/profile.component';

const routes: Routes = [

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'articles',
    component: ArticleComponent,
  },

  {
    path: 'editor',
    component: EditorComponent,
    canActivate: [authGuard]
  },

  {
    path: 'editor/:id',
    component: EditorComponent,
    canActivate: [authGuard]
  },

  {
    path: 'article/:id',
    component: ArticleDetailsComponent
  },
  {
  path: 'profile/:username',
  component: ProfileComponent
},

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}
