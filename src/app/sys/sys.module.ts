import { NgModule }                       from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { SysRoutingModule }           from './sys-routing.module';
import { LaptopIframeComponent }      from './pages/laptop-iframe/laptop-iframe.component';
import { NgxThreeModule, ThObject3D } from 'ngx-three';
import { UrlPipe }                    from './pages/laptop-iframe/url.pipe';
import { DkComponent }                from './pages/dk/dk.component';
import { KymComponent }                   from './pages/kym/kym.component';
import { BusComponent }                   from './pages/bus/bus.component';
import { PortalComponent }                from './pages/portal/portal.component';
import { IphoneComponent }                from './pages/iphone/iphone.component';
import { SandboxThreeComponent }  from './pages/sandbox-three/sandbox-three.component';
import { OverviewComponent }      from './pages/overview/overview.component';
import { WarehouseComponent }     from './pages/warehouse/warehouse.component';
import { CtrlComponent }           from './pages/ctrl/ctrl.component';
import { NavigationMenuComponent } from './lib/components/navigation-menu/navigation-menu.component';
import { MatMenuModule }                  from '@angular/material/menu';
import { MatButtonModule }                from '@angular/material/button';
import { ChartsComponent } from './pages/charts/charts.component';
import { ChordChartComponent } from './pages/charts/lib/components/chord-chart/chord-chart.component';
import { BarChartComponent } from './pages/charts/lib/components/bar-chart/bar-chart.component';
import { SankeyChartComponent } from './pages/charts/lib/components/sankey-chart/sankey-chart.component';
import { HeatMapComponent } from './pages/charts/lib/components/heat-map/heat-map.component';
import { PieChartComponent } from './pages/charts/lib/components/pie-chart/pie-chart.component';
import { ForceDirectedChartComponent } from './pages/charts/lib/components/force-directed-chart/force-directed-chart.component';
import { CurlComponent } from './pages/curl/curl.component';
import { InstancedCubesComponent } from './pages/instanced-cubes/instanced-cubes.component';
import { CubeSceneComponent }     from './pages/cube-scene/cube-scene.component';
import { LowPolyScenesComponent } from './pages/low-poly-scenes/low-poly-scenes.component';
import { TubeComponent }          from './pages/tube/tube.component';




@NgModule({
	          imports: [
		          CommonModule,
		          SysRoutingModule,
		          NgxThreeModule,
		          NgOptimizedImage,
		          MatMenuModule,
		          MatButtonModule,
		          LaptopIframeComponent,
		          UrlPipe,
		          DkComponent,
		          KymComponent,
		          BusComponent,
		          PortalComponent,
		          IphoneComponent,
		          SandboxThreeComponent,
		          OverviewComponent,
		          WarehouseComponent,
		          CtrlComponent,

		          ChartsComponent,
		          ChordChartComponent,
		          BarChartComponent,
		          SankeyChartComponent,
		          HeatMapComponent,
		          PieChartComponent,
		          ForceDirectedChartComponent,
		          CurlComponent,
		          InstancedCubesComponent,
		          CubeSceneComponent,
		          LowPolyScenesComponent,
		          TubeComponent
	          ]

          })
export class SysModule {}
