
import React, { Component } from 'react';
import { Line } from 'react-chartjs-2';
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

export default class PointTrafficStats extends Component {
	constructor(props) {
		super(props);
		this.state = {
			updated: false,
			weeks: [],
			points: [],
		}
		this.handleUpdate = this.handleUpdate.bind(this);
	}
	componentDidMount(){
		let params;
		if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'overview') {
			params = ""
		} else if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'rewards') {
			params = "burning"
		} else if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'earning') {
			params = "earning"
		} else if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'coalitions') {
			params = "coalition"
		}
		this.getFilterWeek();
		this.getDailyUserTraffic(params, "");
	}
	
		handleUpdate = (e) => {
			console.log("handleUpdate", e.target.value)
			e.preventDefault();
		let params;
		if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'overview') {
			params = ""
		} else if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'rewards') {
			params = "burning"
		} else if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'earning') {
			params = "earning"
		} else if (window.location.href.substring(window.location.href.lastIndexOf('/') + 1) == 'coalitions') {
			params = "coalition"
		}
		this.getDailyUserTraffic(params, e.target.value);
	  };
	  
	  getFilterWeek(){
			service
			  .getFilterWeek()
			  .then(response => {
			console.log('getFilterWeek', response.data.data)
				  this.setState({weeks: response.data.data})
			})
	  }

	  getDailyUserTraffic(distribution, filter){
		service
      	.getDailyUserTraffic(distribution, filter)
      	.then(response => {
          var labels = [];
          var dataChart = [];
          var dataArray = [];
          response.data.data.map(function(item){
            labels.push(item.date)
            item.detail.map(function(detail){
              dataArray.push({date:item.date, label: detail.label, value: detail.value2})
            })
          })
        let groupByData = dataArray.map((item)=>  item.label ).filter((item, i, ar) => ar.indexOf(item) === i).sort((a, b)=> a - b).map(item=>{
            let new_list = dataArray.filter(itm => itm.label == item).map(itm=>itm.value);
            return {label:item,value:new_list}
        });
        console.log('groupByData DailyUserTraffic', groupByData);
        groupByData.map(function(item){
              let color;
              if (item.label == "Burning") {
                  color = ChartConfig.color.danger
              } else if (item.label == "Earning") {
                  color = ChartConfig.color.warning
              } else if (item.label == "Coalition") {
                  color = ChartConfig.color.primary
              }
              dataChart.push({
                label: item.label,
                backgroundColor: 'rgba(255,255,255,0.4)',
                borderWidth: 2,
                borderColor: color,
                hoverBackgroundColor: 'rgba(144,97,255,0.4)',
                hoverBorderColor: 'rgba(144,97,255,0.4)',
                data: item.value
            })
        })
        const DataDailyPoint= {labels: labels, datasets: dataChart};
        this.setState({points: DataDailyPoint})
		  })
  }

	render() {
		return (
		<div>
			<select className="pull-right" onChange={(e) => this.handleUpdate(e)} value={this.state.value}>
				<option value="">Filter</option>
                {this.state.weeks.map((row,index)=> {
                      return (
                            <option key={index} value={row.item2}>{row.filter} | {row.item2}</option>
                      );
				})}
			</select>
			<Line data={this.state.points}  options={options} />
		</div>
			
		);
	}
}


