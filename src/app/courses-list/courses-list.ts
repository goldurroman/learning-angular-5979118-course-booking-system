import { Component, OnInit } from '@angular/core';
import { CourseCard } from '../course-card/course-card';
import { NgStyle } from '@angular/common';
import { Course } from '../models/course.model';
import { CourseService } from '../services/course';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CourseCard],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css',
})
export class CoursesList implements OnInit {
  title = 'Courses List Component 2';
  courses: Course[] = [];

  constructor(private courseService: CourseService) {};

  ngOnInit(): void {
    console.log('CoursesList component initialized');
    this.courses = this.courseService.getCourses();
  }

  onCourseBooked(course:any): void {
    alert(`Parent Heard about one course booked: ${course.title}`);
  }

  wishlist: Course[] = [];
  onCourseAdded(course:any): void {
    this.wishlist.push(course);
  }
  
}
