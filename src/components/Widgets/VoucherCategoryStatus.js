import React, { Component } from 'react';
import { Bar } from 'react-chartjs-2';
import ChartConfig from 'Constants/chart-config';
import {dashboardService as service } from '../../services/dashboard';

export const data = {
	labels: ['March', 'April', 'May', 'June'],
	datasets: [
		{
			label: 'Voucher Available per Category​',
			backgroundColor: '#CC3636',
			borderColor: 'rgba(255,99,132,1)',
			borderWidth: 1,
			hoverBackgroundColor: '#FA7070',
			hoverBorderColor: 'rgba(255,99,132,1)',
			data: [80, 20, 56, 55]
		}
	]
};

const options = {
	legend: {
		labels: {
			fontColor: ChartConfig.legendFontColor
		}
	},
	scales: {
		xAxes: [{
			gridLines: {
				color: ChartConfig.chartGridColor
			},
			ticks: {
				fontColor: ChartConfig.axesColor
			}
		}],
		yAxes: [{
			gridLines: {
				color: ChartConfig.chartGridColor
			},
			ticks: {
				fontColor: ChartConfig.axesColor,
				beginAtZero: true,
				precision: 0
			}
		}]
	}
};

export default class VoucherCategoryStatus extends Component {

	constructor(props) {
		super(props);
		this.state = {
			vouchers: [],
		}
	}

	componentDidMount(){
        this.getActiveVoucherCategory();
	}
	
	getActiveVoucherCategory() {
		service
      	.getActiveVoucherCategory()
      	.then(response => {
			var labels = [];
			var values  =[];
			response.data.data.map(function(voucher, index){
			  labels[index] = voucher.label
			  values[index] = voucher.value
			})
			const data = {
				labels: labels,
				datasets: [
					{
						label: 'Voucher Available Per Category',
						backgroundColor: ChartConfig.color.danger,
						borderColor: ChartConfig.color.danger,
						borderWidth: 1,
						hoverBackgroundColor: ChartConfig.color.danger,
						hoverBorderColor: ChartConfig.color.danger,
						data: values
					}
				]
			}
			console.log('getActiveVoucherCategory', response.data.data)
			this.setState({vouchers:data})
		})
	}

	render() {
		return (
			<div className="text-center">
				{/* <h2 className="text-muted mb-5">Voucher Available per Category​</h2> */}
				{/* <Bar data={data} options={options} /> */}
				<Bar data={this.state.vouchers} options={options} />
			</div>
		);
	}
}

