import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { LessonsListComponent } from './features/lessons/lessons-list.component';
import { LessonDetailComponent } from './features/lessons/lesson-detail.component';
import { TypingTestComponent } from './features/typing-test/typing-test.component';
import { TypingTestStartComponent } from './features/typing-test/typing-test-start.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { title: 'Dashboard' }
  },
  {
    path: 'lessons',
    children: [
      {
        path: '',
        component: LessonsListComponent,
        data: { title: 'Lessons' }
      },
      {
        path: ':id',
        component: LessonDetailComponent,
        data: { title: 'Lesson Detail' }
      }
    ]
  },
  {
    path: 'typing-test',
    children: [
      {
        path: '',
        component: TypingTestComponent,
        data: { title: 'Typing Test' }
      },
      {
        path: 'start',
        component: TypingTestStartComponent,
        data: { title: 'Start Test' }
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
