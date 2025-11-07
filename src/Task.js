// src/Task.js
export class Task {
  constructor(id, title, done = false, deadline = null) {
    this.id = String(id);
    this.title = String(title).trim();
    this.done = Boolean(done);
    this.deadline = deadline ? new Date(deadline) : null;
  }

  toggle() {
    this.done = !this.done;
  }

  toJSON() {
    return { 
      id: this.id, 
      title: this.title, 
      done: this.done,
      deadline: this.deadline ? this.deadline.toISOString() : null
    };
  }

  static from(obj) {
    if (!obj) return null;
    return new Task(obj.id, obj.title, obj.done, obj.deadline);
  }
}

// TimedTask extends Task with deadline functionality
export class TimedTask extends Task {
  constructor(id, title, done = false, deadline = null) {
    super(id, title, done, deadline);
  }

  isOverdue() {
    if (!this.deadline || this.done) return false;
    return new Date() > this.deadline;
  }

  getDeadlineText() {
    if (!this.deadline) return '';
    
    const now = new Date();
    const diff = this.deadline - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (this.isOverdue()) {
      const absDays = Math.abs(days);
      const absHours = Math.abs(hours);
      if (absDays > 0) return `Overdue by ${absDays} day${absDays !== 1 ? 's' : ''}`;
      if (absHours > 0) return `Overdue by ${absHours} hour${absHours !== 1 ? 's' : ''}`;
      return 'Overdue';
    }
    
    if (days > 0) return `Due in ${days} day${days !== 1 ? 's' : ''}`;
    if (hours > 0) return `Due in ${hours} hour${hours !== 1 ? 's' : ''}`;
    return 'Due soon';
  }

  static from(obj) {
    if (!obj) return null;
    return new TimedTask(obj.id, obj.title, obj.done, obj.deadline);
  }
}