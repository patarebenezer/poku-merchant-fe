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
	VoucherCategoryStatsWidget,
	TierDistributionStatsWidget,
	FavouriteVoucherStatsWidget,
	VoucherPerformanceStatsWidget,
} from "Components/Widgets";

// widgets data
import {
	trafficStatus,
} from './data';
	
export default class RewardsWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			dataVouchers: [],
			voucher_status: [],
			total_voucher: 0,
			merchant_voucher_summary: [],
			months: [],
			filter: '',
			purchaseExchange: [],
			voucherPurchase: [],
			merchants: [],
			merchantparts: [],
			fromReportingDate: null,
			toReportingDate: null
		}
	}

	componentDidMount(){
		this.getReportingDate();
		this.getActiveVoucher();
		this.getVoucherStatus();
		this.getMerchantVoucherSummary();
		this.getFilterForDownload();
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

	getActiveVoucher() {
		service
      	.getActiveVoucher('')
      	.then(response => {
			  this.setState({total_voucher: response.data.data.value})
		})
	}

	getVoucherStatus() {
		service
      	.getVoucherStatus('')
      	.then(response => {
			  console.log(response);
			  this.setState({voucher_status: response.data.data})
		})
	}

	getMerchantVoucherSummary() {
		// service
      	// .getMerchantVoucherSummary()
      	// .then(response => {
		// 	  this.setState({merchant_voucher_summary: response.data.data})
		// })
	}

	handleUpdate = (e) => {
		console.log("handleUpdate", e.target.value)
		e.preventDefault();
		this.setState({filter:e.target.value})
	}

	downloadData = () => {
		this.getDownloadPurchaseExchangeHistory();
	}

	getFilterForDownload() {
		service
      	.getFilterForDownload('burninghistory')
      	.then(response => {
			  console.log('getFilterForDownload', response.data.data);
			  this.setState({months: response.data.data})
		})
	}

	
	getDownloadPurchaseExchangeHistory() {
		service
      	.getDownloadPurchaseExchangeHistory(this.state.filter)
      	.then(response => {
			  console.log('getDownloadPurchaseExchangeHistory', response.data.data);
			//   this.setState({purchaseExchange: response.data.data.filename})
			this.getDownloadFile(response.data.data, 'PurchaseExchange')
		})
	}


	getMerchantVoucherSummary() {
		service
      	.getMerchantVoucherSummary(this.state.filter)
      	.then(response => {
			  console.log('getMerchantVoucherSummary', response.data.data);
			  this.setState({merchants: response.data.data, merchantparts: response.data.data[0].detail})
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
		var items = []
		{this.state.merchants.map((item, index) => {
			items.push(item.detail)
		})}
		
		
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>Rewards | Dashboard</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Rewards Dashboard'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
				
				<div className="row">
					<div className="col-sm-6 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Active Voucher" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<ActiveVoucherStatsWidget colorData="text-center text-warning" TotalVoucher={this.state.total_voucher}/>
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
					<div className="col-sm-6 col-md-6 w-xs-half-block">
						<RctCollapsibleCard heading="Voucher Status" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<div className="table-responsive">
										<Table>
											<TableBody>
												<Fragment>
												{this.state.voucher_status.map(n => {
													return (
														<TableRow hover key={n.status}>
															<TableCell>{n.status}</TableCell>
															<TableCell align="right">{n.count}</TableCell>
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
					<div className="col-sm-12 col-md-12 w-xs-half-block">
						<RctCollapsibleCard heading="Merchant Voucher Summary" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell colSpan="1" align="center">&nbsp;</TableCell>
														{this.state.merchants.map((item, index) => {
															return (
															<TableCell colSpan="2" align="center">{item.month_name}</TableCell>
															)
														})}
													</TableRow>
													<TableRow>
														<TableCell align="center">&nbsp;</TableCell>
														{this.state.merchants.map((item, index) => {
														return (
															<>
															<TableCell align="center"># vouchers</TableCell>
															<TableCell align="center"># pts</TableCell>
															</>
															)
														})}
													</TableRow>
												</TableHead>
												<TableBody>
													{this.state.merchantparts.map((item, index) => {
														return (
																<TableRow hover key={index}>
																	<TableCell>{item.partner_name}</TableCell>
																	{items.map((value, i) => {
																		return ( 
																		<>
																			<TableCell align="center">{value[index].sum_vouchers}</TableCell>
																			<TableCell align="center">{value[index].sum_pts}</TableCell>
																		</>
																		)
																	})}
																</TableRow>
																)
														})}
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
						<RctCollapsibleCard heading="Voucher Available Per Category" fullBlock>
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
				</div>

				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
									<VoucherPerformanceStatsWidget
											chartData={trafficStatus}
										/>
									</div>
								</div>
							</div>
					</div>
				</div>

				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
						<RctCollapsibleCard heading="Download Voucher Purchase and Point Exchange History" headingCustomClasses={'padding-bottom-25'} fullBlock>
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
