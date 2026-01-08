
import React, { Component } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import ChartConfig from 'Constants/chart-config';
import {dashboardService as service } from '../../services/dashboard';
import Moment from 'moment';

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
				fontColor: ChartConfig.axesColor
			}
		}]
	}
};

export default class VoucherPerformanceStats extends Component {
	constructor(props) {
		super(props);
		this.state = {
			weeks: [],
      users: [],
      points: [],
      active_users: [],
      startDate: '',
      endDate: '',
      startEnd: '',
			
		}
		this.handleUpdate = this.handleUpdate.bind(this);
  }
  
  componentDidMount(){
    this.getFilterWeek();
    this.getDefaultFilterWeek();
    this.getVoucherPerformanceSummary("");
}

	handleUpdate = (e) => {
		console.log("handleUpdate", e.target.value)
		e.preventDefault();
    const idx = e.target.selectedIndex;
    const option = e.target.querySelectorAll('option')[idx];
    const startEnd = option.getAttribute('data-date');
    console.log('option date', startEnd)
    this.setState({startEnd: startEnd})
    this.getVoucherPerformanceSummary(e.target.value);
  };
  
  getFilterWeek(){
		service
      	.getFilterWeek()
      	.then(response => {
        console.log('getFilterWeek', response.data.data)
			  this.setState({weeks: response.data.data})
		})
  }

  getDefaultFilterWeek(){
		service
      	.getDefaultFilterWeek()
      	.then(response => {
        console.log('getDefaultFilterWeek', response.data.data)
			  this.setState({startDate: response.data.data.minDate, endDate:  response.data.data.maxDate})
		})
  }
  
  groupByLabel = async(xs, key) => {
      return xs.reduce(function(rv, x) {
            (rv[x[key]] = rv[x[key]] || []).push(x);
            return rv;
      }, {});
  };

  getVoucherPerformanceSummary(filter){
		service
      	.getVoucherPerformanceSummary(filter)
      	.then(response => {
          var labels = [];
          response.data.data.map(function(item, index){
              labels[index] =  Moment(item.value).format('YYYY-MM-DD')
          })

          var dataLabel =  labels.filter((li, idx, self) => self.map(itm => itm).indexOf(li) === idx)
          var groupByData = response.data.data.reduce((res, { label, value2 }) => {
                (res[label] = res[label] || []).push(value2);
                return res;
              }, {});
          var dataChart = [];
          Object.entries(groupByData).forEach( async(item, index) => {
              let color;
              if (Object.values(item)[0] == "Issued") {
                color = ChartConfig.color.danger
              } else if (Object.values(item)[0] == "Swiped") {
                color = ChartConfig.color.warning
              } else if (Object.values(item)[0] == "View") {
                color = ChartConfig.color.primary
              }
              dataChart.push({
                    label: Object.values(item)[0],
                    backgroundColor: 'rgba(255,255,255,0.4)',
                    borderWidth: 2,
                    borderColor: color,
                    hoverBackgroundColor: 'rgba(144,97,255,0.4)',
                    hoverBorderColor: 'rgba(144,97,255,0.4)',
                    data: Object.values(item)[1]
              })
          })
        const dataVouchers = {labels: dataLabel, datasets: dataChart};
			  this.setState({vouchers: dataVouchers})
		})
  }
  
  
	render() {
    
		return (
		<>
		<div className="col-sm-12 col-md-12 w-xs-half-block">
          <div className="row">
							<div className="col-sm-12 col-md-12 col-xl-8">
								<h3>Voucher Performance Summary</h3>
                <p>Date : {this.state.startEnd ? this.state.startEnd : `${this.state.startDate} - ${this.state.endDate}`} </p>
							</div>
							<div className="col-sm-12 col-md-12 col-xl-4" style={{height: '40px', paddingTop: '20px'}}>
								<select onChange={(e) => this.handleUpdate(e)} value={this.state.value}>
									<option value="">Filter</option>
                  {this.state.weeks.map((row,index)=> {
                      return (
                            <option key={index} data-date={row.filter} value={row.item2}>{row.filter} | {row.item2}</option>
                      );
									})}
								</select>
							</div>
						</div>
						<Line height={100} data={this.state.vouchers}  options={options} />
					</div>

		</>
		);
	}
}


