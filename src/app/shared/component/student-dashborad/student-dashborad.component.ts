import { Component, OnInit } from '@angular/core';
import { IStudent } from '../../models/student';
import { SnackbarService } from '../../service/snackBar.service';
import { studentsData } from '../../const/student';


@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashborad.component.html',
  styleUrls: ['./student-dashborad.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  editObj!: IStudent;

  studentsArr: IStudent[] = [];

  constructor(
    private snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.studentsArr = studentsData;
  }

  onAddStudent(std: IStudent) {

    this.studentsArr.push(std);

    this.snackBar.openSnackBar(
      `The student with id ${std.stdId} added successfully !!!`
    );
  }

  onRemoveStudent(id: string) {

    let getIndex = this.studentsArr.findIndex(
      std => std.stdId === id
    );

    let removedStudent = this.studentsArr.splice(getIndex, 1);

    this.snackBar.openSnackBar(
      `The student with id ${removedStudent[0].stdId} is removed successfully !!!`
    );
  }

  onEditStudent(std: IStudent) {

    this.editObj = std;
  }

  onUpdateStudent(updatedObj: IStudent) {

    const index = this.studentsArr.findIndex(
      std => std.stdId === updatedObj.stdId
    );

    this.studentsArr[index] = updatedObj;

    this.snackBar.openSnackBar(
      `The student with id ${updatedObj.stdId} updated successfully !!!`
    );

    this.editObj = {
      fname: '',
      lname: '',
      email: '',
      contact: '',
      isActive: true,
      stdId: ''
    };
  }
}