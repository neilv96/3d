import { Component }                                   from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInput }                                    from '@angular/material/input';
import { MatDialogRef }                                from '@angular/material/dialog';

export interface GeneratorConfigIntf {
	count: number,
	xPadding: number,
	zPadding: number
}

@Component({
	           selector   : 'app-optimizer-dialog',
	           standalone : true,
	           imports    : [
		           ReactiveFormsModule,
		           MatInput
	           ],
	           templateUrl: './optimizer-dialog.component.html',
	           styleUrl   : './optimizer-dialog.component.scss'
           })



export class OptimizerDialogComponent {

	constructor(
			private dialogRef: MatDialogRef<OptimizerDialogComponent>
	) {
	}

	optimizeFg = new FormGroup({
		                           pallets : new FormControl<number>(20),
		                           xPadding: new FormControl<number>(0),
		                           zPadding: new FormControl<number>(0)
	                           });

	submit() {

		let palletCount: number = +this.optimizeFg.get('pallets')!.value!;
		let xPadding: number = +this.optimizeFg.get('xPadding')!.value!;
		let zPadding: number = +this.optimizeFg.get('zPadding')!.value!;


		let config: GeneratorConfigIntf = {
			count: palletCount,
			xPadding: xPadding,
			zPadding: zPadding
		};
		this.dialogRef.close(config);
	}
}
