import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable()
export class NtFileUploadService {

  constructor(private http: HttpClient) { }

  uploadFile(path, data){
    if(path && data && data.length > 0){
      return this.http.post(path, data)
    }else {
      if(!path)
      console.log('Please provide path')
      if(!data)
      console.log('Please provide Data to uplaod')
    }
  }
}
