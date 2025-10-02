import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MailService {
  private apiUrl = 'http://localhost:8001/mail/send';

  constructor(private http: HttpClient) {}

  sendEmail(to: string, subject: string, body: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    const requestBody = { to, subject, body };
    
    return this.http.post(this.apiUrl, requestBody, { headers }).pipe(
      catchError((error) => {
        console.error('Erreur HTTP:', error);
        return throwError(() => error);
      })
    );
  }
}