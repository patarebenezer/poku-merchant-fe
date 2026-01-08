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

import {
	PointEarningStatsWidget,
	TotalCustomerStatsWidget,
	AgeDistributionStatsWidget,
	PreferenceDistributionStatsWidget,
	UserTrafficStatsWidget,
	PointTrafficStatsWidget,
	PokuDailyPerformanceStatsWidget,
	TierDistributionStatsWidget,
	GenderDistributionStatsWidget
} from "Components/Widgets";

// widgets data
import {
	visitorsData,
	salesData,
	ordersData,
	topSellingProducts,
	ageStatus,
	preferenceStatus,
	trafficStatus,
} from './data';

export default class CoalitionsWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			dataEarningRate: [],
			dataPoint: [],
			dataTotalCustomer: [],
			months: [],
			filter: '',
			fromReportingDate: null,
			toReportingDate: null,
			total_customer: 0,
			point_rate: 0,
			value_in_idr: 0,
			value_in_poinpoku: 0,
		}
	}

	componentDidMount() {
		this.getReportingDate();
		this.getAllPointRate();
		this.getFilterForDownload();
		this.getPointIssuedSummary();
		this.getTotalCustomer();
		this.getTotalCustomerPerMerchant();
		this.getPointRate();
	}

	handleUpdate = (e) => {
		console.log("handleUpdate", e.target.value)
		e.preventDefault();
		this.setState({ filter: e.target.value })
	}

	getFilterForDownload() {
		service
			.getFilterForDownload('earninghistory')
			.then(response => {
				console.log('getFilterForDownload', response.data.data);
				this.setState({ months: response.data.data })
			})
	}

	downloadData = () => {
		this.getDownloadEarningHistory();
	}

	getReportingDate() {
		service
			.getReportingDate()
			.then(response => {
				let dateFrom = response.data.data.min_date ? Moment(response.data.data.min_date).format('YYYY-MM-DD') + ' 00:00:00' : null;
				let dateTo = response.data.data.min_date ? Moment(response.data.data.max_date).format('YYYY-MM-DD') + ' 23:59:59' : null;
				this.setState({ fromReportingDate: dateFrom, toReportingDate: dateTo })
			})
	}

	getAllPointRate() {
		service
			.getAllPointRate('earning')
			.then(response => {
				console.log('getAllPointRate', response.data.data);
				this.setState({ dataEarningRate: response.data.data })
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

	getTotalCustomerPerMerchant() {
		service
			.getTotalCustomerPerMerchant('earning')
			.then(response => {
				console.log('getTotalCustomerPerMerchant', response.data.data);
				this.setState({ dataTotalCustomer: response.data.data })
			})
	}

	getPointIssuedSummary() {
		service
			.getPointIssuedSummary('')
			.then(response => {
				console.log('getPointIssuedSummary', response.data.data);
				this.setState({ dataPoint: response.data.data })
			})
	}

	getDownloadEarningHistory() {
		service
			.getDownloadEarningHistory(this.state.filter)
			.then(response => {
				console.log('getDownloadEarningHistory', response.data.data);
				this.getDownloadFile(response.data.data, 'EarningHistory')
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
					<title>TSEL | Earning Ecosystem</title>
					<meta name="description" content="Earning Ecosystem" />
				</Helmet>
				<PageTitleBar title={'Earning Ecosystem'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />

				<div className="row">
					<div className="col-sm-6 col-md-4 w-xs-half-block">
						<div className="bg-white border" style={{ display: "grid" }}>
							<TotalCustomerStatsWidget TotalCustomer={this.state.total_customer} title="Earning Customer" colorData="text-center text-danger" />
							<PointEarningStatsWidget valueIdr={this.state.value_in_idr} valuePoku={this.state.value_in_poinpoku} />
						</div>
					</div>
					<div className="col-sm-6 col-md-4 w-xs-half-block">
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
					<div className="col-sm-6 col-md-4 w-xs-half-block">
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
											chartData={preferenceStatus}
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
											chartData={ageStatus}
										/>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>
				</div>

				<PokuDailyPerformanceStatsWidget chartData="all" />

				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Point Earning Rate" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell>Earning Partner</TableCell>
														<TableCell align="right">Value IN IDR</TableCell>
														<TableCell align="right">Value IN POKU</TableCell>
														<TableCell align="right">Latest Update</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
														{this.state.dataEarningRate.map((n, index) => {
															return (
																<TableRow hover key={index}>
																	<TableCell>{n.partner_name}</TableCell>
																	<TableCell align="right">{n.value_in_partner_pts}</TableCell>
																	<TableCell align="right">{n.value_in_poinpoku}</TableCell>
																	<TableCell align="right">{Moment(n.updated_date).format('YYYY-MM-DD HH:mm')}</TableCell>
																</TableRow>
															);
														})}
													</Fragment>
												</TableBody>
											</Table>
										</div>

									</div>
								</div>

							</div>
						</RctCollapsibleCard>
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Point Issued Per Merchant" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell>&nbsp;</TableCell>
														<TableCell align="right">Point Issued</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
														{this.state.dataPoint.map((n, index) => {
															console.log('this dataPoint', this.state.dataPoint)
															return (
																<TableRow hover key={index}>
																	<TableCell>{n.month_name}</TableCell>
																	<TableCell align="right">{n.detail.map((point) => point.pts_issued)}</TableCell>
																</TableRow>
															);
														})}
													</Fragment>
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
						<RctCollapsibleCard heading="Total Customer Per Merchant" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell>&nbsp;</TableCell>
														<TableCell align="right">#Distinct Customers</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
														{this.state.dataTotalCustomer.map(n => {
															return (
																<TableRow hover key={n.id}>
																	<TableCell>{n.partner_name}</TableCell>
																	<TableCell align="right">{n.value}</TableCell>
																</TableRow>
															);
														})}
													</Fragment>
												</TableBody>
											</Table>
										</div>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>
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
													{this.state.months.map((row, index) => {
														return (
															<option key={index} value={row.month_no}>{row.month_name}</option>
														);
													})}
												</select>
											</div>
											<div className="col-sm-12 col-md-12 col-xl-8">
												<button onClick={this.downloadData}>Download CSV</button>
											</div>
										</div>
									</div>
								</div>
							</div>
						</RctCollapsibleCard>
					</div>
				</div>



			</div>
		)
	}
}
