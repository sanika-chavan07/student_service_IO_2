import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { StudentFormComponent } from './shared/component/student-form/student-form.component';

import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { FormsModule } from '@angular/forms';
import { MatCommonModule } from '@angular/material/core';
import { StudentDashboardComponent } from './shared/component/student-dashborad/student-dashborad.component';
import { StudentService } from './shared/service/student.service';

import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { StdTableComponent } from './shared/component/student-table/student-table.component';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';



@NgModule({
  declarations: [
    AppComponent,
    StudentDashboardComponent,
    
    StudentFormComponent,
    GetConfirmComponent,
    StdTableComponent
    
    


    
    

   


  ],
  imports: [
    BrowserModule,
    FormsModule,
    MatCommonModule,
    BrowserModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    BrowserAnimationsModule




  
  ],
  providers: [
    StudentService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
