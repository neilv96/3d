import { AfterViewInit, Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { Chart, ChartDataset, ChartOptions, ChartType, DefaultDataPoint, Plugin }           from 'chart.js/auto';




@Component({
	           selector   : 'app-chart',
	           standalone : true,
	           imports    : [],
	           templateUrl: './chart.component.html',
	           styleUrl   : './chart.component.scss'
           })
export class ChartComponent implements AfterViewInit, OnChanges {

	@ViewChild('ChartWrapper') chartWrapper!: ElementRef;
	@Input() datasets: ChartDataset<any, any>[] = [];
	@Input() max: number = 0;

	@Input() labels: any[] = [];
	@Input() options: ChartOptions<any>;
	private ctx?: CanvasRenderingContext2D;
	public chartObj!: Chart<ChartType, DefaultDataPoint<ChartType>, string>;

	ngAfterViewInit(): void {

		setTimeout(() => {
			this.buildChart();
		}, 500);
	}

	ngOnChanges(changes: SimpleChanges) {
		if (this.chartObj) {

			if (changes['labels']) {
				this.chartObj.data.labels = this.labels;
			}

			if (changes['datasets']) {
				this.chartObj.data.datasets = this.datasets;
			}

			if (this.ctx && this.chartObj) {
				setTimeout(() => this.chartObj?.update(), 250);
			}

		}
	}

	buildChart(): void {
		if (this.chartWrapper) {

			const plugins: Plugin<any>[] = [];

			this.ctx = this.chartWrapper.nativeElement.getContext('2d') as CanvasRenderingContext2D;
			this.chartObj = new Chart(
					this.ctx,
					{
						type   : 'bar',
						data   : {
							labels  : this.labels,
							datasets: this.datasets
						},


						options: {
							layout: {
								padding: {
									right: 10
								}
							},
							plugins    : {
								legend: {
									labels: {
										color: 'white',
										font: {
											size: 10
										}
									}
								}
							},
							indexAxis  : 'y',
							events     : [ 'mousemove', 'click' ],
							hover      : {
								mode     : 'point',
								intersect: true
							},
							interaction: {
								intersect: true,
								mode     : 'dataset'
							},
							responsive : true,
							scales     : {

								x: {
									stacked: true,
									max: this.max,
									ticks  : {

										display: false
									}
								},
								y: {
									stacked: true,
									ticks  : {
										display: false
									}
								}
							}
						},

						plugins
					}
			);

			console.log(this.chartObj);

		}
	}
}
