import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  GanttModule,
  ToolbarService,
  EditService,
  SelectionService,
  SortService,
  FilterService
} from '@syncfusion/ej2-angular-gantt';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GanttModule],
  templateUrl: './app.html',
  providers: [
    ToolbarService,
    EditService,
    SelectionService,
    SortService,
    FilterService
  ]
})
export class App implements OnInit {

  public data: any[] = [];

  public taskSettings = {
  id: 'TaskID',
  name: 'TaskName',
  startDate: 'StartDate',
  endDate: 'EndDate',
  progress: 'Progress',
  child: 'subtasks',
  dependency: 'Predecessor'
};


  public toolbar: string[] = [
    'Add',
    'Edit',
    'Delete',
    'Update',
    'Cancel'
  ];

  public editSettings: object = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    mode: 'Dialog'   // ⭐ better UI popup editing
  };

  public labelSettings = {
  taskLabel: '${TaskName} - ${Progress}%'
};

  public columns: object[] = [
    { field: 'TaskID', headerText: 'Task ID', width: 80 },
    { field: 'TaskName', headerText: 'Task Name', width: 200 },
    { field: 'StartDate', headerText: 'Start Date', format: 'yMd' },
    { field: 'Duration', headerText: 'Duration' },
    { field: 'Progress', headerText: 'Progress' }
  ];

  constructor(private http: HttpClient) {}

 ngOnInit() {
  this.http.get<any>('assets/approved-plan.json')
    .subscribe(plan => {

      this.data = plan.tasks.map((task: any) => {

        // ⭐ Parent task dates
        const parentStart = new Date(task.schedule_status.scheduled_start_time);
        const parentEnd = new Date(task.schedule_status.scheduled_end_time);

        const parentDuration =
          (parentEnd.getTime() - parentStart.getTime()) / (1000 * 60 * 60);

        // ⭐ Map Operations (Child Tasks)
        const operations = task.operations.map((op: any, index: number) => {

          const start = new Date(op.scheduled_start_time);
          const end = new Date(op.scheduled_end_time);

          let durationHours =
            (end.getTime() - start.getTime()) / (1000 * 60 * 60);

          // Prevent 0 or negative durations
          durationHours = Math.max(durationHours, 1);

          return {
            TaskID: op.id,
            TaskName: op.operation_type + ' - ' + op.machine_name,
            StartDate: start,
            Duration: durationHours,
            Progress: op.progress,

            // ⭐ Dependency based on sequence
            Predecessor: index > 0
              ? task.operations[index - 1].id + 'FS'
              : null
          };
        });

        // ⭐ Return Parent Job
        return {
          TaskID: task.id,
          TaskName: task.job_details.job_order_number,
          StartDate: parentStart,
          Duration: Math.max(parentDuration, 1),
          Progress: task.operation_metrics.completion_percentage,
          subtasks: operations
        };

      });

      console.log("FINAL GANTT DATA:", this.data);

    });
}


}
