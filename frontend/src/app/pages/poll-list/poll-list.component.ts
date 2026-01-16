import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { PollsService } from '../../services/polls.service';
import { Poll } from '../../entities/poll.interface';

@Component({
  selector: 'app-poll-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './poll-list.component.html',
  styleUrl: './poll-list.component.scss'
})
export class PollListComponent implements OnInit {
  private readonly pollsService = inject(PollsService);

  polls = toSignal(this.pollsService.polls$, { initialValue: [] });
  loading = toSignal(this.pollsService.loading$, { initialValue: false });
  error = toSignal(this.pollsService.error$, { initialValue: null });

  ngOnInit(): void {
    this.pollsService.loadPolls();
  }

  retry(): void {
    this.pollsService.loadPolls();
  }

  trackByPollId(index: number, poll: Poll): string {
    return poll.id;
  }
}
