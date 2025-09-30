import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HelloComponent } from './hello.component';
import { NtFileUploadComponent } from './nt-file-upload.component';
import { HttpClientModule } from '@angular/common/http';
import { NtFileUploadService } from './nt-file-upload.service';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TnFileUploadComponent } from './tn-file-upload/tn-file-upload.component'

@NgModule({
  imports:      [ BrowserModule, ReactiveFormsModule, HttpClientModule, FormsModule ],
  declarations: [ AppComponent, HelloComponent, NtFileUploadComponent, TnFileUploadComponent ],
  providers : [NtFileUploadService],
  bootstrap:    [ AppComponent ]
})
export class AppModule { }
