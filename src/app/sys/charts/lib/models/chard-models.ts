export interface ForceDataIntf {
	links: ForceLinkIntf[];
	// links: HierarchyLink<ForceLinkIntf>[];
	// nodes: HierarchyNode<ForceNodeIntf>[];
	nodes: ForceNodeIntf[];
}

export interface ForceLinkIntf {
	source: number; //force node id
	target: number; //force node id
	color: string; //color of link (line)
}

export interface ForceNodeIntf {
	id: number;
	name: string;
	color: string;
}