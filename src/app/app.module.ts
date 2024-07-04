import { NgModule, provideExperimentalZonelessChangeDetection } from '@angular/core';
import { BrowserModule }                                        from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { SysComponent } from './sys/sys.component';
import { AppRoutingModule } from './app-routing.module';
import { SysModule } from './sys/sys.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
    SysComponent
  ],
	          imports: [
		          BrowserModule,
		          AppRoutingModule,
		          SysModule,
            BrowserAnimationsModule
	          ],
  providers: [provideExperimentalZonelessChangeDetection()],
  bootstrap: [AppComponent]
})
export class AppModule { }
