import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SysComponent }          from './sys.component';
import { LaptopIframeComponent } from './pages/laptop-iframe/laptop-iframe.component';
import { DkComponent }           from './pages/dk/dk.component';
import { KymComponent } from './pages/kym/kym.component';
import { BusComponent } from './pages/bus/bus.component';
import { PortalComponent } from './pages/portal/portal.component';
import { IphoneComponent } from './pages/iphone/iphone.component';
import { SandboxThreeComponent }  from './pages/sandbox-three/sandbox-three.component';
import { OverviewComponent }      from './pages/overview/overview.component';
import { WarehouseComponent }     from './pages/warehouse/warehouse.component';
import { CtrlComponent }      from './pages/ctrl/ctrl.component';
import { ChartsComponent } from './pages/charts/charts.component';
import { ThreeCubeComponent } from './pages/three-cube/three-cube.component';
import { CurlComponent } from './pages/curl/curl.component';
import { InstancedCubesComponent } from './pages/instanced-cubes/instanced-cubes.component';
import { CubeSceneComponent }     from './pages/cube-scene/cube-scene.component';
import { LowPolyScenesComponent } from './pages/low-poly-scenes/low-poly-scenes.component';
import { TubeComponent }          from './pages/tube/tube.component';
import { LandingComponent } from './landing/landing.component';
import { ThreeMenuComponent } from './pages/three-menu/three-menu.component';
import { ThreeRelationshipChartComponent } from './pages/three-relationship-chart/three-relationship-chart.component';
import { ThreeTelstraComponent } from './pages/three-telstra/three-telstra.component';
import { MapComponent } from './pages/map/map.component';


export type Status = 'Complete' | 'Incomplete' | 'unknown'

export const routes: Routes = [
	{
		pathMatch : 'full',
		path      : '',
		redirectTo: 'landing'
	},
	{
		path        : 'landing',
		title       : 'Landing',
		component   : LandingComponent,
	},
	{
		path        : 'laptop-iframe',
		title       : 'Laptop I-Frame',
		component   : LaptopIframeComponent,
		data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'dk',
		title       : 'Defence Kit',
		component   : DkComponent,
		data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'kym',
		title       : 'Kym Bot',
		component   : KymComponent,
		data: {
			status: 'Complete'
		}
	},
	{
		path        : 'bus',
		title       : 'Bus',
		component   : BusComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'portal',
		title       : 'Portal',
		component   : PortalComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'iphone',
		title       : 'iPhone',
		component   : IphoneComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'sandbox-three',
		title       : '3D Sandbox',
		component   : SandboxThreeComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'overview',
		title       : '3D Overview',
		component   : OverviewComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'warehouse',
		title       : 'Warehouse',
		component   : WarehouseComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'ctrl',
		title       : 'CTRL',
		component   : CtrlComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'charts',
		title       : 'Charts',
		component   : ChartsComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'cube',
		title       : 'Cube',
		component   : ThreeCubeComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'instanced-cubes',
		title       : 'Instanced Cubes',
		component   : InstancedCubesComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'low-poly',
		title       : 'Low Poly Scenes',
		component   : LowPolyScenesComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'tube',
		title       : 'Tube',
		component   : TubeComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'relationship-chart',
		title       : 'Relationship Chart',
		component   : ThreeRelationshipChartComponent,
				data: {
			status: 'Incomplete'
		}
	},
	{
		path        : 'telstra-logo',
		title       : 'Telstra Logo',
		component   : ThreeTelstraComponent,
				data: {
			status: 'Complete'
		}
	},
	{
		path        : 'map',
		title       : 'Map',
		component   : MapComponent,
		data: {
			status: 'Incomplete'
		}
	}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SysRoutingModule { }
