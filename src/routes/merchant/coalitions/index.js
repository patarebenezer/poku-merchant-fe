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
	ActiveVoucherStatsWidget,
	TotalCustomerStatsWidget,
	PointExchangeStatsWidget,
	AgeDistributionStatsWidget,
	FavouriteVoucherStatsWidget,
	VoucherCategoryStatsWidget,
	PreferenceDistributionStatsWidget,
	PokuDailyPerformanceStatsWidget,
	TierDistributionStatsWidget,
	GenderDistributionStatsWidget,
	CoalitionPerformanceSummaryStatsWidget,
} from "Components/Widgets";

// widgets data
import {
	visitorsData,
	salesData,
	ordersData,
	topSellingProducts,
	trafficStatus,
} from './data';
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
			name : "Vouchers Bought",
			m1: "10",
			m2: "20",
			m3: "30",
			total: "60"
		},{
			id : "2",
			name : "Customers Redeeming",
			m1: "15",
			m2: "35",
			m3: "25",
			total: "75"
		},{
			id : "3",
			name : "Total points exchanged",
			m1: "25",
			m2: "55",
			m3: "55",
			total: "135"
		}]
			
export default class CoalitionsWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			total_customer: 0,
			total_voucher: 0,
			fromReportingDate: null,
			toReportingDate: null,
			value_in_poinpoku: 0,
			value_in_partner_pts: 0,
			months: [],
			filter: '',
		}
	}

	componentDidMount(){
		this.getReportingDate();
		this.getFilterForDownload();
		this.getTotalCustomer();
		this.getActiveVoucher();
		this.getPointRate();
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
		.getFilterForDownload('burninghistory')
      	.then(response => {
			  console.log('getFilterForDownload', response.data.data);
			  this.setState({months: response.data.data})
		})
	}

	getTotalCustomer() {
		service
      	.getTotalCustomer('coalition')
      	.then(response => {
			  this.setState({total_customer: response.data.data.value})
		})
	}

	getActiveVoucher() {
		service
      	.getActiveVoucher('')
      	.then(response => {
			  this.setState({total_voucher: response.data.data.value})
		})
	}

	getPointRate() {
		service
      	.getPointRate('coalition')
      	.then(response => {
			  console.log('exchange_rate', response.data.data.value_in_partner_pts)
			  this.setState({value_in_partner_pts: response.data.data.value_in_partner_pts, value_in_poinpoku: response.data.data.value_in_poinpoku})
		})
	}

	downloadPointExchangeHistory = () => {
		this.getDownloadPointExchangeHistory();
	}

	downloadCustInfo = () => {
		this.getDownloadCustomerInformation();
	}

	getDownloadPointExchangeHistory() {
		service
      	.getDownloadPointExchangeHistory(this.state.filter)
      	.then(response => {
			console.log('getDownloadPointExchangeHistory', response.data.data);
			this.getDownloadFile(response.data.data, 'PointExchangeHistory')
		})
	}

	getDownloadCustomerInformation() {
		service
      	.getDownloadCustomerInformation('coalition')
      	.then(response => {
			console.log('getDownloadCustomerInformation', response.data.data);
			this.getDownloadFile(response.data.data, 'CoalitionCustomerInformation')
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
					<title>Coalitions Partnership | Dashboard</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Coalitions Partnership Dashboard'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
				
				<h1>POKU OVERVIEW</h1>

				<div className="row">
					<div className="col-sm-6 col-md-6 w-xs-half-block">
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<ActiveVoucherStatsWidget colorData="text-center text-warning" TotalVoucher={this.state.total_voucher}/>
								</div>
							</div>
						</div>
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Active Voucher per Category" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<VoucherCategoryStatsWidget
											chartData={trafficStatus}
										/>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>	
				</div>

				<hr style={{'border' : '1px solid blue'}}></hr>

				<h1>MERCHANT OVERVIEW</h1>

				<div className="row">
				<div className="col-sm-6 col-md-4 w-xs-half-block">
						<div className="dash-cards" style={{ display: "grid" }}>
						<div className="card pt-30 mb-20" style={{display: "grid", justifyContent: 'center', alignContent: 'center'}}>
									<p className='text-center text-warning fw-bold text-uppercase' style={{fontSize: "1.2rem"}}>Coalitions Customer</p>
									<TotalCustomerStatsWidget TotalCustomer={this.state.total_customer} colorData="text-center text-warning"/>
								</div>
								{/* <div className="card pt-30 mb-20" style={{display: "grid", justifyContent: 'center', alignContent: 'center'}}> */}
									{/* <p className='text-center text-warning fw-bold text-uppercase' style={{fontSize: "1.2rem"}}>Poin Exchange Rate</p> */}
									{/* <PointExchangeStatsWidget valuePartner={this.state.value_in_partner_pts} valuePoku={this.state.value_in_poinpoku} /> */}
								{/* </div> */}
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
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Favourite Redemption Category" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<FavouriteVoucherStatsWidget
											chartData={trafficStatus}
										/>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>
					<CoalitionPerformanceSummaryStatsWidget/>
				</div>

				<PokuDailyPerformanceStatsWidget chartData="user_point"/>

				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Download Points Exchange History​" headingCustomClasses={'padding-bottom-25'} fullBlock>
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
												<button onClick={this.downloadPointExchangeHistory}>Download CSV</button>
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
