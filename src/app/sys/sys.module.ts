import { NgModule }                       from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { SysRoutingModule }               from './sys-routing.module';
import { HomeComponent }              from './home/home.component';
import { NgxThreeModule, ThObject3D } from 'ngx-three';
import { UrlPipe }                    from './home/url.pipe';
import { DkComponent }                    from './dk/dk.component';
import { KymComponent }                   from './kym/kym.component';
import { BusComponent }                   from './bus/bus.component';
import { PortalComponent }                from './portal/portal.component';
import { IphoneComponent }                from './iphone/iphone.component';
import { SandboxThreeComponent }          from './sandbox-three/sandbox-three.component';
import { OverviewComponent }              from './overview/overview.component';
import { WarehouseComponent }             from './warehouse/warehouse.component';
import { CtrlComponent }                  from './ctrl/ctrl.component';
import { MenuStackComponent }             from './menu-stack/menu-stack.component';
import { NavigationMenuComponent }        from './lib/components/navigation-menu/navigation-menu.component';
import { MatMenuModule }                  from '@angular/material/menu';
import { MatButtonModule }                from '@angular/material/button';
import { TestPageComponent }              from './test-page/test-page.component';
import { ThreeWrapperComponent }          from './lib/components/three-wrapper/three-wrapper.component';
import { ChartsComponent } from './charts/charts.component';
import { ChordChartComponent } from './charts/lib/components/chord-chart/chord-chart.component';
import { BarChartComponent } from './charts/lib/components/bar-chart/bar-chart.component';
import { SankeyChartComponent } from './charts/lib/components/sankey-chart/sankey-chart.component';
import { HeatMapComponent } from './charts/lib/components/heat-map/heat-map.component';




@NgModule({
	          declarations: [
		          HomeComponent,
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
		          MenuStackComponent,
		          NavigationMenuComponent,
		          TestPageComponent,
		          ThreeWrapperComponent,
            ChartsComponent,
            ChordChartComponent,
            BarChartComponent,
            SankeyChartComponent,
            HeatMapComponent
	          ],
	          exports     : [
		          NavigationMenuComponent,
		          ThreeWrapperComponent
	          ],
	          imports     : [
		          CommonModule,
		          SysRoutingModule,
		          NgxThreeModule,
		          NgOptimizedImage,
		          MatMenuModule,
		          MatButtonModule
	          ],

          })
export class SysModule {}
