import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SysComponent } from './sys.component';
import { HomeComponent } from './home/home.component';
import { DkComponent } from './dk/dk.component';
import { KymComponent } from './kym/kym.component';
import { BusComponent } from './bus/bus.component';
import { PortalComponent } from './portal/portal.component';
import { IphoneComponent } from './iphone/iphone.component';
import { SandboxThreeComponent } from './sandbox-three/sandbox-three.component';
import { OverviewComponent } from './overview/overview.component';
import { WarehouseComponent } from './warehouse/warehouse.component';
import { CtrlComponent } from './ctrl/ctrl.component';
import { MenuStackComponent } from './menu-stack/menu-stack.component';
import { TestPageComponent } from './test-page/test-page.component';
import { ChartsComponent } from './charts/charts.component';
import { DemoComponent } from './demo/demo.component';
import { ThreeCubeComponent } from './three-cube/three-cube.component';
import { CurlComponent } from './curl/curl.component';
import { InstancedCubesComponent } from './instanced-cubes/instanced-cubes.component';
import { CubeSceneComponent } from './cube-scene/cube-scene.component';
import { LowPolyScenesComponent } from './low-poly-scenes/low-poly-scenes.component';
import { TubeComponent } from './tube/tube.component';
import { LandingComponent } from './landing/landing.component';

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
		path        : 'home',
		title       : 'Home',
		component   : HomeComponent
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
		path        : 'menu-stack',
		title       : 'Menu Stack',
		component   : MenuStackComponent
	},
	{
		path        : 'test-page',
		title       : 'Test Page',
		component   : TestPageComponent
	},
	{
		path        : 'charts',
		title       : 'Charts',
		component   : ChartsComponent
	},
	{
		path        : 'demo',
		title       : 'Demo',
		component   : DemoComponent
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
	}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SysRoutingModule { }
