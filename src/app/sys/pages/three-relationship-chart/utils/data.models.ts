export type DriftWordType =
		| 'who'
		| 'what'
		| 'when'
		| 'where'
		| 'how'
		| 'why'

export type DriftDescHighlightType<T> = {
	[key in DriftWordType]: T
}

export interface DriftDictIntf {
	label: string;
}

export const DriftDict: DriftDescHighlightType<DriftDictIntf> = {
	who  : {
		label: 'Who'
	},
	what : {
		label: 'What'
	},
	when : {
		label: 'When'
	},
	where: {
		label: 'Where'
	},
	how  : {
		label: 'How'
	},
	why  : {
		label: 'Why'
	}
};

export interface DriftIntf {
	why: number;
	who: number;
	what: number;
	when: number;
	where: number;
	how: number;
}

export type DriftFocusIntf = {
	[key in DriftWordType]: string[];
}

export interface ObligationAreaIntf {
	fullName: string;
	acronym: string;
}

export interface ObligationBaseIntf {
	obligation: ObligationIntf,
	controls: ControlSubIntf[]
}

export interface ExtendedObligationBaseIntf extends ObligationBaseIntf {
	sortTotal?: number;
	valuesPct?: number[];
}

export interface ControlBaseIntf {
	control: ControlIntf,
	obligations: ObligationSubIntf[]
}

export type ObligationDbType = Record<string, ObligationBaseIntf>;

export type ControlDbType = Record<string, ControlBaseIntf>;

export type ObligationSubIntf =
		ObligationIntf
		& LinkedIntf
export type ControlSubIntf =
		ControlIntf
		& LinkedIntf

export interface ObligationIntf {
	id: string,
	name: string,
	area: string,
	subarea: string,
	source: string,
	description: string
}

export interface ControlIntf {
	id: string,
	title: string,
	owner: string,
	objectives: string,
	description: string,
	type: string,
	remediationPriority: string,
	drift: DriftIntf,
	driftFocus: DriftFocusIntf

}

export type LinkScoreType =
		| 0
		| 1
		| 2
		| 3
		| 4

export interface LinkedIntf {
	linkageStrength: LinkScoreType,
	suggestions: string[],
	rating: number,
}

//AllObligationStatementsToControls.json

export interface ObligationStatementsRecordIntf {
	RecordId: number;
	Id: string;
	Name: string;
	Area: string;
	SubArea: string;
	Description: string;
	Type: string;
	Sources: string[];
	Statements: ObligationStatementsStatementIntf[];
}

export interface ObligationStatementsStatementIntf {
	RecordId: number;
	Id: string;
	Description: string;
	Link: ObligationStatementsLinkIntf[];
}

export interface ObligationStatementsLinkIntf {
	RecordId: number;
	LinkageStrength: number;
	LinkageStrengthName: string;
	Rating: number;
	Reason: string;
	RemediationPriority: number;
	RemediationPriorityName: string;
	Suggetions: string[];
	Control: ObligationStatementsControlIntf;
}

export interface ObligationStatementsControlIntf {
	RecordId: number;
	Id: string;
	Type: string;
	Name: string;
	Owner: string;
	Description: string;
	Objectives: string;
	LabelGroups: ObligationStatementsLabelGroupIntf[];
}

export interface ObligationStatementsLabelGroupIntf {
	Category: string;
	AggregateScore: number;
	AggregateName: string;
	Items: ObligationStatementsItemIntf[];
}

export interface ObligationStatementsItemIntf {
	RecordId: number;
	Value: string;
	Score: number;
	ScoreName: string;
}

export interface BreachesIntf {
	'Service Provider': string,
	'Outcome': string,
	'Report Date': string,
	'Report Summary': string
}

export interface NetworkObligationIntf {
	'RecordId': number,
	'Id': string,
	'Name': string,
	'Area': string,
	'StatementCoverage': 0 | 1 | 2,//This is the calculated statement coverage for an obligation value {0,1,2} to be used in the front end obligation circles - empty (0), half(1), or full(2)
	'Controls': NetworkControlIntf[]
}

export interface NetworkControlIntf {
	'RecordId': number,
	'Id': string,
	'Title': string,
	'LinkageStrength': 1 | 2 | 3,//This is the Kym link value {1,2,3} between obligation and control
	'LinkageRegister': 1 | 2,//This is a binary 0 or 1 based on if the GRC Register has the link between obligation and control
	'LinkageCalculated': 1 | 2 | 3 | 4 //This is the calculated linkage value {1,2,3,4} to be used in the front end visual wheel - red solid(1), yellow solid(2), green solid (3), yellow dashed (4)
}
