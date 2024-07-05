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

export const routes: Routes = [
	{
		pathMatch : 'full',
		path      : '',
		redirectTo: 'landing'
	},
	{
		path        : 'landing',
		title       : 'Landing',
		component   : LandingComponent
	},
	{
		path        : 'laptop-iframe',
		title       : 'Laptop I-Frame',
		component   : LaptopIframeComponent
	},
	{
		path        : 'dk',
		title       : 'Defence Kit',
		component   : DkComponent
	},
	{
		path        : 'kym',
		title       : 'Kym Bot',
		component   : KymComponent
	},
	{
		path        : 'bus',
		title       : 'Bus',
		component   : BusComponent
	},
	{
		path        : 'portal',
		title       : 'Portal',
		component   : PortalComponent
	},
	{
		path        : 'iphone',
		title       : 'iPhone',
		component   : IphoneComponent
	},
	{
		path        : 'sandbox-three',
		title       : '3D Sandbox',
		component   : SandboxThreeComponent
	},
	{
		path        : 'overview',
		title       : '3D Overview',
		component   : OverviewComponent
	},
	{
		path        : 'warehouse',
		title       : 'Warehouse',
		component   : WarehouseComponent
	},
	{
		path        : 'ctrl',
		title       : 'CTRL',
		component   : CtrlComponent
	},
	{
		path        : 'charts',
		title       : 'Charts',
		component   : ChartsComponent
	},
	{
		path        : 'cube',
		title       : 'Cube',
		component   : ThreeCubeComponent
	},
	{
		path        : 'cube-scene',
		title       : 'Cube Scene',
		component   : CubeSceneComponent
	},
	{
		path        : 'curl',
		title       : 'Curl Orb',
		component   : CurlComponent
	},
	{
		path        : 'instanced-cubes',
		title       : 'Instanced Cubes',
		component   : InstancedCubesComponent
	},
	{
		path        : 'low-poly',
		title       : 'Low Poly Scenes',
		component   : LowPolyScenesComponent
	},
	{
		path        : 'tube',
		title       : 'Tube',
		component   : TubeComponent
	},
	{
		path        : 'spinning-menu',
		title       : 'Spinning Menu',
		component   : ThreeMenuComponent
	},
	{
		path        : 'relationship-chart',
		title       : 'Relationship Chart',
		component   : ThreeRelationshipChartComponent
	},
	{
		path        : 'telstra-logo',
		title       : 'Telstra Logo',
		component   : ThreeTelstraComponent
	}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SysRoutingModule { }
