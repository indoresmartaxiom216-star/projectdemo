import { Component, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { environment } from '../../environment';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements AfterViewInit {

  contactForm: FormGroup;
  isLoading = false;
  successMsg = '';
  errorMsg = '';
  formSubmitted = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute
  ) {
    this.contactForm = this.fb.group({
      name:        ['', [Validators.required, Validators.minLength(2)]],
      email:       ['', [Validators.required, Validators.email]],
      contact:     ['', [Validators.required, Validators.pattern(/^\+?[0-9\s\-]{7,15}$/)]],
      company:     ['', Validators.required],
      designation: ['', Validators.required],
    });
  }

  ngAfterViewInit(): void {
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          const el = document.getElementById(fragment);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    });
  }

  get f() { return this.contactForm.controls; }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMsg = '';
    this.errorMsg = '';

    this.http.post<{ success: boolean; message: string }>(
      `${environment.apiUrl}/send-mail`,
      this.contactForm.value
    ).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.formSubmitted = true;
          this.contactForm.reset();
        } else {
          this.errorMsg = 'Something went wrong. Please try again.';
        }
      },
      error: () => {
        this.isLoading = false;
        this.errorMsg = 'Failed to send message. Please try again later.';
      }
    });
  }

  resetForm() {
    this.formSubmitted = false;
    this.successMsg = '';
    this.errorMsg = '';
    this.contactForm.reset();
  }
}