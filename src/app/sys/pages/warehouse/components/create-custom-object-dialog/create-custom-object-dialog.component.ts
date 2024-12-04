import { Component }                                                from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInput }                                                 from '@angular/material/input';
import * as THREE                              from 'three';
import { MatDialogRef }                        from '@angular/material/dialog';



export interface CustomObjectConfigIntf {
	height: number
	width: number
	depth: number
	name: string
}

@Component({
  selector: 'app-create-custom-object-dialog',
  standalone: true,
	           imports: [
		           FormsModule,
		           MatInput,
		           ReactiveFormsModule
	           ],
  templateUrl: './create-custom-object-dialog.component.html',
  styleUrl: './create-custom-object-dialog.component.scss'
})



export class CreateCustomObjectDialogComponent {

	constructor(
			private dialogRef: MatDialogRef<CreateCustomObjectDialogComponent>
	) {
	}

	objectFormGroup = new FormGroup({
		                                name  : new FormControl<string>('Custom_Object_1'),
		                                height: new FormControl<number>(1),
		                                width : new FormControl<number>(1),
		                                depth : new FormControl<number>(1)
	                                });



	submit() {
		let height: number = this.objectFormGroup.get('height')!.value!;
		let width: number = this.objectFormGroup.get('width')!.value!;
		let depth: number = this.objectFormGroup.get('depth')!.value!;
		let name: string = this.objectFormGroup.get('name')!.value!;

		let resp: CustomObjectConfigIntf = {
			name: name,
			height: height,
      width: width,
      depth: depth
		};

		this.dialogRef.close(resp);

	}
}
