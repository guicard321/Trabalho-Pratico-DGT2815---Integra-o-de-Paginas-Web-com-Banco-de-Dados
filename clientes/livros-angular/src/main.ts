import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app/app.component';
import { LivroListaComponent } from './app/livro-lista/livro-lista.component';
import { LivroDadosComponent } from './app/livro-dados/livro-dados.component';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      FormsModule,
      RouterModule.forRoot([
        { path: '', redirectTo: 'lista', pathMatch: 'full' },
        { path: 'lista', component: LivroListaComponent },
        { path: 'dados', component: LivroDadosComponent }
      ])
    )
  ]
}).catch(err => console.error(err));