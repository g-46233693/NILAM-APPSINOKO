import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators, FormControl } from '@angular/forms';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: [ './app.component.css' ]
})
export class AppComponent implements OnInit  {
  name = 'File Upload';
  ntFileUploadDemoForm: FormGroup;
  multiple: Boolean = false;
  displayfile: Boolean = true;
  displayname: Boolean = true;
  displaysize: Boolean = true;
  customupload: Boolean = false;
  showCustomRemoveButton: Boolean = true;
  clearFieldAfterCustomUploading: Boolean = false;
  path: String = '';
  accept: String = '';
  size: String = '4000';
  maxFileCount: Number = 1;
  uploadLabel: String = '';
  removeLabel: String = '';
  image: FormControl;

  constructor(){}
  
  ngOnInit(){
    this.ntFileUploadDemoForm = new FormGroup({
      image: new FormControl(),
      multiple : new FormControl(false),
      displayfile: new FormControl(true),
      displayname:  new FormControl(true),
      displaysize: new FormControl(true),
      customupload: new FormControl(false),
      showCustomRemoveButton: new FormControl(true),
      clearFieldAfterCustomUploading: new FormControl(false),
      path: new FormControl(''),
      size: new FormControl('4000'),
      uploadLabel: new FormControl(''),
      removeLabel: new FormControl(''),
      accept: new FormControl('image/*'),
      maxFileCount: new FormControl('')
    });
    this.ntFileUploadDemoForm.valueChanges.subscribe((change)=>{
      this.size = change.size;
      this.accept = change.accept;
      this.clearFieldAfterCustomUploading = change.clearFieldAfterCustomUploading;
      this.showCustomRemoveButton = change.showCustomRemoveButton;
      this.customupload = change.customupload;
      this.displayfile = change.displayfile;
      this.displaysize = change.displaysize;
      this.displayname = change.displayname;
      this.multiple = change.multiple;
      this.path = change.path;
      this.removeLabel = change.removeLabel;
      this.uploadLabel = change.uploadLabel;
      this.maxFileCount = change.maxFileCount;
    })
  }

  CheckFileUpload(e){
    console.log('e CheckFileUpload',e)
  }
}
