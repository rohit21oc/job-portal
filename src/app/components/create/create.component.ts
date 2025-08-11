import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JobService } from 'src/app/services/job.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css'] 
})
export class CreateComponent {
  jobForm: FormGroup;
  skills = ['JavaScript', 'Java', 'Python', 'Django', 'Rust'];

  constructor(private fb: FormBuilder, private jobService: JobService, private router: Router) {
    this.jobForm = this.fb.group({
      postId: [0, Validators.required],
      postProfile: ['', Validators.required],
      reqExperience: [0, Validators.required],
      postDesc: ['', Validators.required],
      postTechStack: [[]],
    });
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
      this.jobService.createJob(this.jobForm.value).subscribe(() => this.router.navigate(['/']));
      alert("Job added successfully");
      this.jobForm.reset();
    }
  }
}
