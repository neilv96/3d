import { Component }                                   from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInput }                                    from '@angular/material/input';
import { MatDialogRef }                                from '@angular/material/dialog';

@Component({
  selector: 'app-optimizer-dialog',
  standalone: true,
	           imports: [
		           ReactiveFormsModule,
		           MatInput
	           ],
  templateUrl: './optimizer-dialog.component.html',
  styleUrl: './optimizer-dialog.component.scss'
})
export class OptimizerDialogComponent {

	constructor(
			private dialogRef: MatDialogRef<OptimizerDialogComponent>
	) {
	}
	optimizeFg = new FormGroup({
		                                pallets  : new FormControl<number>(20),
	                                });



	submit() {

		let palletCount: number = this.optimizeFg.get('pallets')!.value!;

		this.dialogRef.close(palletCount);
	}
}
