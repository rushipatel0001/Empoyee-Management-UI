import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
  }

  register(data: any) {
    return this.http.post(
      `${this.apiUrl}/auth/register`,
      data
    );
  }

  login(data: any) {
    return this.http.post(
      `${this.apiUrl}/auth/login`,
      data
    );
  }
}