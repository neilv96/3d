import { Injectable }                                                                                                                                   from '@angular/core';
import { BreachesIntf, ControlDbType, NetworkObligationIntf, ObligationAreaIntf, ObligationBaseIntf, ObligationDbType, ObligationStatementsRecordIntf } from './data.models';
import { BehaviorSubject }                                                                                                                              from 'rxjs';




@Injectable({
	            providedIn: 'root'
            })
export class DataStorageService {

	obligationDb: BehaviorSubject<ObligationDbType> = new BehaviorSubject<ObligationDbType>({});
	obligationAreas: BehaviorSubject<ObligationAreaIntf[]> = new BehaviorSubject<ObligationAreaIntf[]>([]);

	controlsDb: BehaviorSubject<ControlDbType> = new BehaviorSubject<ControlDbType>({});
	controlOwners: BehaviorSubject<string[]> = new BehaviorSubject<string[]>([]);

	statementsDb: BehaviorSubject<ObligationStatementsRecordIntf[]> = new BehaviorSubject<ObligationStatementsRecordIntf[]>([]);
	breachesDb: BehaviorSubject<BreachesIntf[]> = new BehaviorSubject<BreachesIntf[]>([]);

	// Used for filtering/searching
	obligationsWithoutControls: BehaviorSubject<ObligationBaseIntf[]> = new BehaviorSubject<ObligationBaseIntf[]>([]);
	obligationsWithControls: BehaviorSubject<ObligationBaseIntf[]> = new BehaviorSubject<ObligationBaseIntf[]>([]);

	networkChartData: BehaviorSubject<NetworkObligationIntf[]> = new BehaviorSubject<NetworkObligationIntf[]>([]);

	// obligationControlHierarchy: BehaviorSubject<ObligationControlMappingIntf[]> = new BehaviorSubject<ObligationControlMappingIntf[]>([]);

	constructor() {
		// this.controlsDb.subscribe(p => console.log(p));
	}
}
