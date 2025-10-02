import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PartenaireService {
  private apiUrl = 'http://localhost:8065/partenaire';

  constructor(private http: HttpClient) {}

  // Partner CRUD operations
  getAllPartenaires(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }

  getPartenaireById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/get/${id}`);
  }

  addPartenaire(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/add`, formData);
  }

  updatePartenaire(id: number, partenaire: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update/${id}`, partenaire);
  }

  deletePartenaire(partenaireId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${partenaireId}`);
  }

  // Contract-related methods
  getContractsByPartenaireId(partenaireId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/get/${partenaireId}/contrats`);
  }

  getPartenairesWithMoreThanXContracts(x: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/more-than/${x}/contracts`);
  }
}