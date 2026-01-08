/**
 * Earning Dashboard
 */

import React, { Component, Fragment } from 'react';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';

import { Helmet } from "react-helmet";
// intl messages
import IntlMessages from 'Util/IntlMessages';

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// rct collapsible card
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';
import {dashboardService as service } from '../../../services/dashboard';

import Moment from 'moment';
import { NotificationManager } from 'react-notifications';

import {
	PointEarningStatsWidget,
	EarningCustomerStatsWidget,
	AgeDistributionStatsWidget,
	PreferenceDistributionStatsWidget,
	PokuDailyPerformanceStatsWidget,
	PointIssueSummaryStatsWidget,
	TierDistributionStatsWidget,
	GenderDistributionStatsWidget,
	AverageCustomerEarningStatsWidget,
} from "Components/Widgets";

// widgets data
import {
	visitorsData,
	salesData,
	ordersData,
	topSellingProducts,
	trafficStatus,
} from './data';
import { point } from 'leaflet';
	const dataAvg = [{
			id : "1",
			name : "Platinum",
			value: "IDR 3M"
		},{
			id : "2",
			name : "Gold",
			value: "IDR 2,5M"
		},{
			id : "3",
			name : "Silver",
			value: "IDR 1M"
		}]
		
	const dataPoint = [{
			id : "1",
			name : "HappyFresh",
			m1: "30",
			m2: "20",
			m3: "10",
			total: "60"
		},{
			id : "2",
			name : "BNI Point",
			m1: "15",
			m2: "25",
			m3: "35",
			total: "75"
		},{
			id : "3",
			name : "LinkAja",
			m1: "35",
			m2: "10",
			m3: "15",
			total: "60"
		}]
			
export default class EarningWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			total_customer: 0,
			point_rate: 0,
			point_issued_summary: [],
			total_summary: 0,
			fromReportingDate: null,
			toReportingDate: null,
			value_in_idr: 0,
			value_in_poinpoku: 0,
			months: [],
			filter: '',
		}
	}

	componentDidMount(){
		this.getReportingDate();
		this.getFilterForDownload();
		this.getTotalCustomer();
		this.getPointRate();
		this.getPointIssuedSummary();
	}

	handleUpdate = (e) => {
		console.log("handleUpdate", e.target.value)
		e.preventDefault();
		this.setState({filter:e.target.value})
	}

	getReportingDate() {
		service
      	.getReportingDate()
      	.then(response => {
			let dateFrom = response.data.data.min_date ? Moment(response.data.data.min_date).format('YYYY-MM-DD') + ' 00:00:00' : null;
			let dateTo = response.data.data.min_date ? Moment(response.data.data.max_date).format('YYYY-MM-DD') + ' 23:59:59' : null;
			this.setState({fromReportingDate: dateFrom, toReportingDate: dateTo})
		})
	}

	getFilterForDownload() {
		service
		.getFilterForDownload('earninghistory')
      	.then(response => {
			  console.log('getFilterForDownload', response.data.data);
			  this.setState({months: response.data.data})
		})
	}

	getTotalCustomer() {
		service
      	.getTotalCustomer('earning')
      	.then(response => {
			  this.setState({total_customer: response.data.data.value})
		})
	}

	getPointRate() {
		service
      	.getPointRate('earning')
      	.then(response => {
			  console.log('point rate', response.data.data.value_in_idr)
			this.setState({value_in_idr: response.data.data.value_in_idr, value_in_poinpoku: response.data.data.value_in_poinpoku})
		})
	}

	getPointIssuedSummary() {
		service
      	.getPointIssuedSummary('earning')
      	.then(response => {
			var total = 0;
			response.data.data.forEach(function(point){
				total += parseInt(point.pts_issued.replace(/,/g, ''));
			});
			var totalSum = total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
			this.setState({point_issued_summary: response.data.data, total_summary: totalSum})
		})
	}

	downloadEarningHistory = () => {
		this.getDownloadEarningHistory();
	}

	downloadCustInfo = () => {
		this.getDownloadCustomerInformation();
	}
	
	getDownloadEarningHistory() {
		service
      	.getDownloadEarningHistory(this.state.filter)
      	.then(response => {
			console.log('getDownloadEarningHistory', response.data.data);
			this.getDownloadFile(response.data.data, 'EarningHistory')
		})
	}

	getDownloadCustomerInformation() {
		service
      	.getDownloadCustomerInformation('earning')
      	.then(response => {
			console.log('getDownloadCustomerInformation', response.data.data);
			this.getDownloadFile(response.data.data, 'EarningCustomerInformation')
		})
	}
	
	getDownloadFile = (items, type) => {
		console.log('itemnya', items)
		let row = [];
		if (Object.keys(items).length > 0) {
			items.forEach((element) => {
				row.push(element);
			});
			
			const replacer = (key, value) => value === null ? '' : value; 
			const header = Object.keys(row[0]);
			let csv = row.map(row => header.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(','));
			csv.unshift(header.join(','));
			csv = csv.join('\r\n');
			var downloadLink = document.createElement("a");
			var blob = new Blob(["\ufeff", csv]);
			var url = URL.createObjectURL(blob);
			downloadLink.href = url;
			downloadLink.download = "poku-download-"+type+"-"+(Moment().format('YYYY-MM-DD'))+".csv";
			document.body.appendChild(downloadLink);
			downloadLink.click();
			document.body.removeChild(downloadLink);
		}else{
			NotificationManager.warning("Empty data");
		}
		
	}

	render() {
		const { match } = this.props;
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>TSEL | Earning Dashboard</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Earning Dashboard'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
				
				<div className="row">
					<div className="col-sm-4 col-md-4 w-xs-half-block">
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<EarningCustomerStatsWidget TotalCustomer={this.state.total_customer} colorData="text-center text-danger"/>
								</div>
							</div>
						</div>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<PointEarningStatsWidget valueIdr={this.state.value_in_idr} valuePoku={this.state.value_in_poinpoku} />
								</div>
							</div>
						</div>
					</div>
					<div className="col-sm-4 col-md-4 w-xs-half-block">
						<RctCollapsibleCard heading="Gender Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<GenderDistributionStatsWidget />
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
					<div className="col-sm-4 col-md-4 w-xs-half-block">
					<RctCollapsibleCard heading="Tier Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<TierDistributionStatsWidget />
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
					
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
					<RctCollapsibleCard heading="Preference Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<PreferenceDistributionStatsWidget
										chartData={trafficStatus}
									/>
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
					<RctCollapsibleCard heading="Age Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<AgeDistributionStatsWidget
										chartData={trafficStatus}
									/>
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
				</div>
				<div className="row">
					<AverageCustomerEarningStatsWidget/>
					<PointIssueSummaryStatsWidget/>
				</div>
				<PokuDailyPerformanceStatsWidget chartData="user_point"/>
				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Download Earning History" headingCustomClasses={'padding-bottom-25'} fullBlock>
							<div className="sub-lvl-heading">
								<i>Choose time filter to download</i>
							</div>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="row">
											<div className="col-sm-12 col-md-12 col-xl-4">
												<select onChange={(e) => this.handleUpdate(e)} value={this.state.value}>
													<option value="">Time Filter</option>
													{this.state.months.map((row,index)=> {
														return (
															<option key={index} value={row.month_no}>{row.month_name}</option>
														);
													})}
												</select>
											</div>
											<div className="col-sm-12 col-md-12 col-xl-8">
												<button onClick={this.downloadEarningHistory}>Download CSV</button>
											</div>
										</div>
									</div>
								</div>
							</div>	
						</RctCollapsibleCard>			
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<div className="col-sm-12 col-md-12 w-xs-half-block">
							<RctCollapsibleCard heading="Download Customer Information" headingCustomClasses={'padding-bottom-25'} fullBlock>
								<div className="sub-lvl-heading">
									<i>Automatically download all of merchant’s customer information</i>
								</div>
								<div className="dash-cards">
									<div className="lazy-up">
										<div className="card pt-30 mb-20">
											<div className="row">
												<div className="col-sm-12 col-md-12 col-xl-8">
													<button onClick={this.downloadCustInfo}>Download CSV</button>
												</div>
											</div>
										</div>
									</div>
								</div>
							</RctCollapsibleCard>
						</div>
					</div>
				</div>

			</div>
		)
	}
}
