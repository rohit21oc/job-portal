import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Job } from '../models/job.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JobService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.baseUrl}/jobPosts`);
  }

  getJobById(id: string): Observable<Job> {
    return this.http.get<Job>(`${this.baseUrl}/jobPost/${id}`);
  }

  createJob(job: Job): Observable<Job> {
    return this.http.post<Job>(`${this.baseUrl}/jobPost`, job);
  }

  updateJob(job: Job): Observable<Job> {
    return this.http.post<Job>(`${this.baseUrl}/jobPost`, job); // same endpoint
  }

  deleteJob(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/jobPost/${id}`);
  }

  searchJobs(keyword: string) {
  return this.http.get<Job[]>(`${this.baseUrl}/jobPost/keyword/${keyword}`);
}
}
