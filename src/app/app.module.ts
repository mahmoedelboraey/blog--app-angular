import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';

import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';

import { RegisterComponent } from './features/auth/pages/register/register.component';
import { LoginComponent } from './features/auth/pages/login/login.component';

import { ArticleComponent } from './features/articles/components/article/article.component';
import { ArticleDetailsComponent } from './features/articles/components/article-details/article-details.component';

import { EditorComponent } from './features/editor/components/editor/editor.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ProfileComponent } from './features/profile/components/profile/profile.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FooterComponent } from './shared/components/footer/footer.component';

@NgModule({
  declarations: [
    App,
    RegisterComponent,
    LoginComponent,
    ArticleComponent,
    EditorComponent,
    NavbarComponent,
    ArticleDetailsComponent,
    ProfileComponent,
    FooterComponent,
  ],

  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule, FormsModule, HttpClientModule],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideClientHydration(withEventReplay()),
  ],

  bootstrap: [App],
})
export class AppModule {}
