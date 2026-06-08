import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import { NgForm } from '@angular/forms';
import { IStudent } from '../../models/student';
import { StudentService } from '../../service/student.service';



@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {

  @ViewChild('stdForm') stdForm!: NgForm;

  @Output() emitNewStd: EventEmitter<IStudent> = new EventEmitter<IStudent>();
  @Output() emitUpdatedStd: EventEmitter<IStudent> = new EventEmitter<IStudent>();

  @Input() getEditStd!: IStudent;

  isInEditMode: boolean = false;

  studentObj: IStudent = {
    fname: '',
    lname: '',
    email: '',
    contact: '',
    isActive: true,
    stdId: ''
  };

  constructor(
    private studentService: StudentService
  ) { }

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges): void {

    const val = changes['getEditStd']?.currentValue;

    if (val && val.stdId) {

      this.isInEditMode = true;

      this.studentObj = {
        ...val
      };

    } else {

      this.isInEditMode = false;

    }
  }

  onStdAdd() {

    let stdObj: IStudent = {
      ...this.studentObj,
      stdId: this.studentService.uuid()
    };

    this.emitNewStd.emit(stdObj);

    this.stdForm.resetForm({
      isActive: true
    });
  }

  onUpdate() {

    const UPDATED_OBJ: IStudent = {
      ...this.studentObj,
      stdId: this.getEditStd.stdId
    };

    this.emitUpdatedStd.emit(UPDATED_OBJ);

    this.stdForm.resetForm({
      isActive: true
    });

    this.studentObj = {
      fname: '',
      lname: '',
      email: '',
      contact: '',
      isActive: true,
      stdId: ''
    };

    this.isInEditMode = false;
  }
}