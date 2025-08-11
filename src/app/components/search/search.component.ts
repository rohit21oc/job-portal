import { Component, OnInit } from '@angular/core';
import { JobService } from 'src/app/services/job.service';
import { Job } from 'src/app/models/job.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  jobs: Job[] = [];
   searchKeyword: string = '';

  constructor(private jobService: JobService, private router: Router) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.jobService.getJobs().subscribe((data) => (this.jobs = data));
  }

  onDelete(id: string): void {
    this.jobService.deleteJob(id).subscribe({
      next:() =>{
 this.loadJobs();
      },  error: (err) => {
      console.error('Delete failed', err);
    }
  })
      
  }

  onEdit(id: string): void {
    this.router.navigate(['/edit', id]);
  }
   onSearch(): void {
    if (this.searchKeyword.trim() === '') {
      this.loadJobs();
    } else {
      this.jobService
        .searchJobs(this.searchKeyword.trim())
        .subscribe((data) => (this.jobs = data));
    }
  }
}
