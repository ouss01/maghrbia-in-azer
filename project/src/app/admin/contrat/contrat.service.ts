import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Contrat {
  idContrat: number;
  numContrat: string;
  startDate: string;
  endDate: string;
  banned: boolean;
  signature: string;
  partenaire: any;
}

@Injectable({
  providedIn: 'root'
})
export class ContratService {
  private apiUrl = 'http://localhost:8065/contrat';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  getAllContrats(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }

  addContrat(contrat: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/add`, contrat, { headers: this.getHeaders() });
  }

  deleteContrat(contratId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${contratId}`, { headers: this.getHeaders() });
  }

  getContratById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/get/${id}`, { headers: this.getHeaders() });
  }

  updateContrat(id: number, contrat: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update/${id}`, contrat, { headers: this.getHeaders() });
  }

  banContrat(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/ban`, {}, { headers: this.getHeaders() });
  }

  unbanContrat(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/unban`, {}, { headers: this.getHeaders() });
  }

  renewContrat(id: number, contrat: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/renew/${id}`, contrat, { headers: this.getHeaders() });
  }

  getContractsByPartenaire(partenaireId: number): Observable<Contrat[]> {
    return this.http.get<Contrat[]>(`${this.apiUrl}/contrats?partenaireId=${partenaireId}`, {
      headers: this.getHeaders()
    });
  }

  signContrat(id: number, signature: string): Observable<any> {
    const body = { signature: signature };
    return this.http.put(`${this.apiUrl}/sign/${id}`, body, { headers: this.getHeaders() });
  }

  findContratsBetweenDates(startDate: string, endDate: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search-between-dates`, {
      params: { startDate, endDate }
    });
  }

  getContratsForPartnersWithMoreThanXContracts(x: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/partners-with-more-than/${x}/contracts`);
  }

  getContratQRCode(contratId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/qrcode/${contratId}`, {
      headers: this.getHeaders(),
      responseType: 'blob'
    });
  }

  getContratHistory(contratId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/history/${contratId}`, { headers: this.getHeaders() });
  }

  generateContratHistoryPdf(contratId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/history/${contratId}/pdf`, {
      headers: this.getHeaders().set('Accept', 'application/pdf'),
      responseType: 'blob'
    });
  }

  clearContratHistory(contratId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/history/${contratId}/clear`, { headers: this.getHeaders() });
  }
}