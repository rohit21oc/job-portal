import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JobService } from 'src/app/services/job.service';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})
export class EditComponent implements OnInit {
  jobForm: FormGroup;
  skills = ['JavaScript', 'Java', 'Python', 'Django', 'Rust'];
  postId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private jobService: JobService
  ) {
    this.jobForm = this.fb.group({
      postId: [''],
      postProfile: ['', Validators.required],
      reqExperience: [0, Validators.required],
      postDesc: ['', Validators.required],
      postTechStack: [[]],
    });
  }

  ngOnInit(): void {
    this.postId = this.route.snapshot.paramMap.get('id');
    if (this.postId) {
      this.jobService.getJobById(this.postId).subscribe((job: Job) => {
        this.jobForm.patchValue(job);
      });
    }
  }

  onSkillChange(event: any, skill: string): void {
    const techStack = this.jobForm.value.postTechStack || [];
    if (event.target.checked) {
      techStack.push(skill);
    } else {
      const index = techStack.indexOf(skill);
      if (index > -1) techStack.splice(index, 1);
    }
    this.jobForm.patchValue({ postTechStack: techStack });
  }

  submitForm(): void {
    if (this.jobForm.valid) {
      this.jobService.createJob(this.jobForm.value).subscribe(() => {
         this.jobForm.reset(); 
        this.router.navigate(['/']);
        
      });
    }
  }
}
