import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, Input, Output,EventEmitter } from '@angular/core';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-course-card',
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCard {
  @Input({required: true}) course!: Course;
  @Output() courseBooked = new EventEmitter<any>();
  @Output() courseAdded = new EventEmitter<any>();

  onCourseBooked(course: Course): void {
    this.courseBooked.emit(course);
  }

  onCourseAdded(course: Course): void {
    this.courseAdded.emit(course);
  }
}
