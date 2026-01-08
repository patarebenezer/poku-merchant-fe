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
import { dashboardService as service } from '../../../services/dashboard';
import Moment from 'moment';
import { NotificationManager } from 'react-notifications';

//Widgets
import {
	AgencyWelcomeBlock,
	ToDoListWidget,
	NewCustomersWidget,
	PersonalSchedule,
	TotalEarnsWithAreaChartWidget,
	NewEmailsWidget,
	EmployeePayrollWidget,
	DailySales,
	TrafficChannel,
	CampaignPerformance
} from "Components/Widgets";

export default class AdsWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			active_ads: '',
			filterAdsHistory: '',
			filterAdsCustomerInfo: '',
			in_apps: [],
			emails: [],
			sms: [],
			filters: [],
			history_in_apps: [],
			history_sms: [],
			fromReportingDate: null,
			toReportingDate: null


		}
	}

	componentDidMount() {
		this.getReportingDate();
		this.getActiveAds();
		this.getFilterForDownload();
		this.getInApp();
		this.getSms();
	}

	handleUpdateAdsHistory = (e) => {
		console.log("handleUpdateAdsHistory", e.target.value)
		e.preventDefault();
		this.setState({ filterAdsHistory: e.target.value })
	}

	handleUpdateAdsCustomerInfo = (e) => {
		console.log("handleUpdateAdsCustomerInfo", e.target.value)
		e.preventDefault();
		this.setState({ filterAdsCustomerInfo: e.target.value })
	}

	getReportingDate() {
		service
			.getReportingDate()
			.then(response => {
				let dateFrom = response?.data?.data.min_date ? Moment(response?.data?.data.min_date).format('YYYY-MM-DD') + ' 00:00:00' : null;
				let dateTo = response?.data?.data.min_date ? Moment(response?.data?.data.max_date).format('YYYY-MM-DD') + ' 23:59:59' : null;
				this.setState({ fromReportingDate: dateFrom, toReportingDate: dateTo })
			})
	}

	getFilterForDownload() {
		service
			.getFilterForDownload('adshistory')
			.then(response => {
				console.log('getFilterForDownload', response?.data?.data);
				this.setState({ filters: response?.data?.data })
			})
	}

	downloadDataAdsHistory = () => {
		this.getDownloadAdsHistory();
	}

	downloadDataAdsHistoryCustomerInfo = () => {
		this.getDownloadAdsCustomerInfo();
	}

	getInApp() {
		service
			.getActiveAdstraffic('InApp')
			.then(response => {
				console.log('InApp', response?.data?.data);
				this.setState({ in_apps: response?.data?.data })
			})
	}

	getActiveAds() {
		service
			.getActiveAds()
			.then(response => {
				console.log('getActiveAds', response?.data?.data.value);
				this.setState({ active_ads: response?.data?.data.value })
			})
	}

	getSms() {
		service
			.getActiveAdstraffic('SMSEmail')
			.then(response => {
				console.log('SMSEmail', response?.data?.data);
				this.setState({ sms: response?.data?.data })
			})
	}

	getDownloadAdsHistory() {
		service
			.getDownloadAdsHistory(this.state.filterAdsHistory)
			.then(response => {
				console.log('getDownloadAdsHistory', response?.data?.data);
				this.getDownloadFile(response?.data?.data, 'AdsHistory')
			})
	}

	getDownloadAdsCustomerInfo() {
		service
			.getDownloadAdsCustomerInfo(this.state.filterAdsCustomerInfo)
			.then(response => {
				console.log('getDownloadAdsCustomerInfo', response?.data?.data);
				this.getDownloadFile(response?.data?.data, 'AdsCustomerInfo')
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
			downloadLink.download = "poku-download-" + type + "-" + (Moment().format('YYYY-MM-DD')) + ".csv";
			document.body.appendChild(downloadLink);
			downloadLink.click();
			document.body.removeChild(downloadLink);
		} else {
			NotificationManager.warning("Empty data");
		}

	}


	render() {
		const { match } = this.props;
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>TSEL | Ads</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Ads Dashboard'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
				<div className="row">
					<div className="col-sm-6 col-md-4 w-xs-half-block">
						<div style={{ display: "grid", background: "rgb(234 237 240)", marginBottom: "24px" }}>
							<div className="text-center text-black" style={{ alignContent: "center", margin: "auto", paddingTop: "20px" }}>
								<div className="rct-block-content ">
									<h4 className="mb-0 text-uppercase">Active Ads</h4>
									<h1 className="mb-10" style={{ fontSize: "45px" }}><span>{this.state.active_ads}</span></h1>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
						<RctCollapsibleCard heading="ACTIVE ADVERTISEMENT – IN APP" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell align="center">Ads ID</TableCell>
														<TableCell align="center">Ads Name</TableCell>
														<TableCell align="center">Partner Name</TableCell>
														<TableCell align="center">Date Started</TableCell>
														<TableCell align="center">Date Ended</TableCell>
														<TableCell align="center">#Sent</TableCell>
														<TableCell align="center">#Engaged</TableCell>
														<TableCell align="center">% Engaged</TableCell>
														<TableCell align="center">#Purchased</TableCell>
														<TableCell align="center">% Purchased</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													{/* <Fragment>
													{this.state.in_apps.map((n, index) => {
														return (
																	<TableRow hover key={index}>
																	<TableCell align="center">{n.ads_id}</TableCell>
																	<TableCell align="center">{n.ads_name}</TableCell>
																	<TableCell align="center">{n.partner_name}</TableCell>
																	<TableCell align="center">{Moment(n.start_date).format("YYYY-MM-DD")}</TableCell>
																	<TableCell align="center">{Moment(n.end_date).format("YYYY-MM-DD")}</TableCell>
																	<TableCell align="center">{n.count_sent}</TableCell>
																	<TableCell align="center">{n.count_engaged}</TableCell>
																	<TableCell align="center">{n.percent_engaged}</TableCell>
																	<TableCell align="center">{n.count_purchased}</TableCell>
																	<TableCell align="center">{n.percent_purchased}</TableCell>
																</TableRow>
														);
													})}
												</Fragment> */}
													<TableRow hover>
														<TableCell align="center">{"SN2112"}</TableCell>
														<TableCell align="center">{"Sample ADS"}</TableCell>
														<TableCell align="center">{"Tokopedia"}</TableCell>
														<TableCell align="center">{"2022-11-01"}</TableCell>
														<TableCell align="center">{"2022-12-02"}</TableCell>
														<TableCell align="center">{"200"}</TableCell>
														<TableCell align="center">{"100"}</TableCell>
														<TableCell align="center">{"60%"}</TableCell>
														<TableCell align="center">{"20"}</TableCell>
														<TableCell align="center">{"20%"}</TableCell>
													</TableRow>
												</TableBody>
											</Table>
										</div>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
						<RctCollapsibleCard heading="ACTIVE ADVERTISEMENT – SMS &amp; Email" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell align="center">Ads ID</TableCell>
														<TableCell align="center">Ads Name</TableCell>
														<TableCell align="center">Partner Name</TableCell>
														<TableCell align="center">Channel</TableCell>
														<TableCell align="center">Date</TableCell>
														<TableCell align="center">#Sent</TableCell>
														<TableCell align="center">#Engaged</TableCell>
														<TableCell align="center">%Engaged</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													{/* <Fragment>
														{this.state.sms.map((n, index) => {
															return (
																<TableRow hover key={index}>
																	<TableCell align="center">{n.ads_id}</TableCell>
																	<TableCell align="center">{n.ads_name}</TableCell>
																	<TableCell align="center">{n.partner_name}</TableCell>
																	<TableCell align="center">{n.channel}</TableCell>
																	<TableCell align="center">{Moment(n.start_date).format("YYYY-MM-DD")}</TableCell>
																	<TableCell align="center">{n.count_sent}</TableCell>
																	<TableCell align="center">{n.count_engaged}</TableCell>
																	<TableCell align="center">{n.percent_engaged}</TableCell>
																</TableRow>
															);
														})}
													</Fragment> */}
													<TableRow hover>
														<TableCell align="center">{"SN8888"}</TableCell>
														<TableCell align="center">{"Telkomsel Halo+"}</TableCell>
														<TableCell align="center">{"Tokopedia"}</TableCell>
														<TableCell align="center">{"2022-11-01"}</TableCell>
														<TableCell align="center">{"2022-12-02"}</TableCell>
														<TableCell align="center">{"200"}</TableCell>
														<TableCell align="center">{"100"}</TableCell>
														<TableCell align="center">{"60%"}</TableCell>
													</TableRow>
												</TableBody>
											</Table>
										</div>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>
				</div>

				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<div className="col-sm-12 col-md-12 w-xs-half-block">
							<RctCollapsibleCard heading="Download Ads History Engagement" headingCustomClasses={'padding-bottom-25'} fullBlock>
								<div className="sub-lvl-heading">
									<i>Filter by ads to download</i>
								</div>
								<div className="dash-cards">
									<div className="lazy-up">
										<div className="card pt-30 mb-20">
											<div className="row">
												<div className="col-sm-12 col-md-12 col-xl-4">
													<select onChange={(e) => this.handleUpdateAdsHistory(e)} value={this.state.value}>
														<option value="">Ads Filter</option>
														{/* {this.state.filters.map((row,index)=> {
															return (
																<option key={index} value={row.ads_id}>{row.ads_name}</option>
															);
														})} */}
													</select>
												</div>
												<div className="col-sm-12 col-md-12 col-xl-8">
													<button onClick={this.downloadDataAdsHistory}>Download CSV</button>
												</div>
											</div>
										</div>
									</div>
								</div>
							</RctCollapsibleCard>
						</div>
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<div className="col-sm-12 col-md-12 w-xs-half-block">
							<RctCollapsibleCard heading="Download Customer &amp; Ads Engagement History" headingCustomClasses={'padding-bottom-25'} fullBlock>
								<div className="sub-lvl-heading">
									<i>Filter by ads to download</i>
								</div>
								<div className="dash-cards">
									<div className="lazy-up">
										<div className="card pt-30 mb-20">
											<div className="row">
												<div className="col-sm-12 col-md-12 col-xl-4">
													<select onChange={(e) => this.handleUpdateAdsCustomerInfo(e)} value={this.state.value}>
														<option value="">Ads Filter</option>
														{/* {this.state.filters.map((row,index)=> {
															return (
																<option key={index} value={row.ads_id}>{row.ads_name}</option>
															);
														})} */}
													</select>
												</div>
												<div className="col-sm-12 col-md-12 col-xl-8">
													<button onClick={this.downloadDataAdsHistoryCustomerInfo}>Download CSV</button>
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
