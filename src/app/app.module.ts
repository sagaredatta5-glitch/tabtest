import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { Tab1Component } from './shared/component/tab1/tab1.component';
import { Tab2Component } from './shared/component/tab2/tab2.component';
import { Tab3Component } from './shared/component/tab3/tab3.component';
import { Tab4Component } from './shared/component/tab4/tab4.component';

@NgModule({
  declarations: [
    AppComponent,
    Tab1Component,
    Tab2Component,
    Tab3Component,
    Tab4Component
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
