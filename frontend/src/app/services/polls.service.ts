import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, catchError, finalize } from 'rxjs/operators';
import { Poll } from '../entities/poll.interface';

@Injectable({
  providedIn: 'root'
})
export class PollsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/polls';

  private pollsSubject = new BehaviorSubject<Poll[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  public polls$: Observable<Poll[]> = this.pollsSubject.asObservable();
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();
  public error$: Observable<string | null> = this.errorSubject.asObservable();

  loadPolls(): void {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.http.get<Poll[]>(this.apiUrl).pipe(
      tap((polls) => {
        this.pollsSubject.next(polls);
      }),
      catchError((error: HttpErrorResponse) => {
        const errorMessage = this.getErrorMessage(error);
        this.errorSubject.next(errorMessage);
        throw error;
      }),
      finalize(() => {
        this.loadingSubject.next(false);
      })
    ).subscribe();
  }

  private getErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return 'Unable to connect to the server. Please check your connection and try again.';
    } else if (error.status === 404) {
      return 'Polls endpoint not found. Please contact support.';
    } else if (error.status >= 500) {
      return 'Server error occurred. Please try again later.';
    } else if (error.status === 401) {
      return 'Unauthorized. Please log in again.';
    } else if (error.status === 403) {
      return 'Access forbidden. You do not have permission to view polls.';
    } else {
      return `An error occurred: ${error.message}`;
    }
  }
}
