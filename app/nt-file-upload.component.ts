import { NtFileUploadService } from './nt-file-upload.service';
import { Observable } from 'rxjs/Observable';
import { ReplaySubject } from 'rxjs';
import { Component, OnInit, Input, OnChanges, Output, ViewChild, EventEmitter, SimpleChanges } from '@angular/core';

@Component({
  selector: 'ntfileupload',
  templateUrl: './nt-file-upload.component.html',
  styleUrls: ['./nt-file-upload.component.css']
})
export class NtFileUploadComponent implements OnInit, OnChanges {

  @Input() multiple: Boolean = false;
  @Input() customupload: Boolean = false;
  @Input() path: String = '';
  @Input() accept: String = '';
  @Input() size: Number = 25000;
  @Input() maxFileCount: Number = 1;
  @Input() displayfile: Boolean = true;
  @Input() displayname: Boolean = true;
  @Input() displaysize: Boolean = true;
  @Input() showCustomRemoveButton: Boolean = true;
  @Input() clearFieldAfterCustomUploading: Boolean = false;
  @Input() uploadLabel: String = 'Upload Files';
  @Input() removeLabel: String = 'Remove Files';

  @Output() ntCustomGetFile = new EventEmitter<any>()

  @ViewChild('ntFileUploader')
  ntFileUploader: any;
  msg: String = '';
  files: any[] = [];
  images: any[] = [];
  ntUploadAllText: String;
  ntClearAllText: String;

  constructor(private uploadService: NtFileUploadService) {
  }
  ngOnInit() {
    this.ntUploadAllText = this.customupload? 'Get Files' : this.uploadLabel ? this.uploadLabel : 'Upload All';
    this.ntClearAllText = this.removeLabel ? this.removeLabel : 'Remove All';
    console.log('NtFileUploadComponent');
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['accept'] && changes['accept'].previousValue != changes['accept'].currentValue) {
      this.accept = changes['accept'].currentValue;
    }
    if (changes['size'] && changes['size'].previousValue != changes['size'].currentValue) {
      this.accept = changes['size'].currentValue
    }
    if (changes['uploadLabel'] && changes['uploadLabel'].previousValue != changes['uploadLabel'].currentValue) {
      this.ntUploadAllText = changes['uploadLabel'].currentValue ? changes['uploadLabel'].currentValue : 'Upload All'
    }
    if (changes['removeLabel'] && changes['removeLabel'].previousValue != changes['removeLabel'].currentValue) {
      this.ntClearAllText = changes['removeLabel'].currentValue ? changes['removeLabel'].currentValue : 'Remove All'
    }
    if (changes['clearFieldAfterCustomUploading'] && changes['clearFieldAfterCustomUploading'].previousValue != changes['clearFieldAfterCustomUploading'].currentValue) {
      if (changes['clearFieldAfterCustomUploading'].currentValue) this.ntRemoveAll();
    }
  }

  ntImportFile(e) {
    console.log('multiple', this.multiple);
    console.log('uploadPath', this.path);
    this.msg = '';
    if (e.srcElement.files && (!this.multiple || e.srcElement.files.length <= this.maxFileCount)) {
      this.files = Array.from(e.srcElement.files);
      if(this.customupload) this.ntCustomGetFile.emit(this.files);
      this.images = [];
      let fileReader = new FileReader();
      for (let i = 0; i < this.files.length; i++) {
        this.readFile(this.files[i]).subscribe(res => {
          console.log(res)
          this.images.push(res);
        })
      }
    } else {
      this.ntRemoveAll();
      console.log('Cannot be more than', this.maxFileCount);
      this.msg = 'Cannot be more than '+ this.maxFileCount + ' files. Change [maxFileCount] property';
      
    }
  }

  ntUpload(index) {
    if (!this.customupload && this.path && !isNaN(index) && index < this.files.length) {
      console.log('asd ad file', index);
      this.images[index].status = "Uploading";
      this.uploadService
        .uploadFile(this.path, [this.files[index]])
        .subscribe(res => {
          console.log('result', res)
          this.images[index].status = "Uploaded";
        }, err => {
          this.images[index].status = "Not Uploaded";
          console.log('error', err)
        })
    }
  }

  ntRemoveAll() {
    this.files = [];
    this.images = [];
    console.log('this.ntFileUploader', this.ntFileUploader)
    this.ntFileUploader.nativeElement.value = "";
    this.msg = '';
  }

  ntRemove(index) {
    if (!isNaN(index) && this.files.length > 0 && index < this.files.length) {
      this.files.splice(index, 1);
      this.images.splice(index, 1);
      console.log('this.files', this.files);
      if(this.customupload) this.ntCustomGetFile.emit(this.files);
      if (this.files.length == 0) this.ntRemoveAll();
    }
  }

  ntUploadAll() {
    if (!this.customupload && this.path && this.files.length > 0) {
      console.log('ntUploadAll', this.files);
    } else {

      if (this.customupload) { console.log('cccc'); this.ntCustomGetFile.emit(this.files); }
      else if (!this.path) console.log('Path is provided');

    }
  }

  readFile(fileToRead: File): Observable<any> {
    let base64Observable = new ReplaySubject<any>(1);
    let fileReader = new FileReader();
    console.log('fileToRead', fileToRead)
    fileReader.onload = event => {
      console.log('fileReader.result', event)
      base64Observable.next({ url: fileReader.result, name: fileToRead.name, size: fileToRead.size, status: '' });
    };
    fileReader.readAsDataURL(fileToRead);
    return base64Observable;
  }
}
