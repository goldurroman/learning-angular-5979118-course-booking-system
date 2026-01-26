import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  constructor() {};

  private  courses : Course[] = [
    { id: 1, title: 'Intro to Angular', description: 'Learn the basics of Angular', price: 49, date: '2025-03-01', onSale: false ,soldOut: false, img: 'Passport_Roman.jpg' },
    { id: 2, title: 'Advanced Angular', description: 'Deep dive into Angular internals', price: 99, date: '2025-04-10', onSale: true, soldOut: true, img: 'angular-logo.png' },
    { id: 3, title: 'Angular and RxJS', description: 'Reactive programming with Angular', price: 79, date: '2025-05-15',onSale: true, soldOut: false, img: 'rx-logo.png' },
  ];

  getCourses(): Course[] {
    return this.courses;
  }
}
