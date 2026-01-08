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

import {
	PointEarningStatsWidget,
	PointExchangeStatsWidget,
	TotalCustomerStatsWidget,
	AgeDistributionStatsWidget,
	PreferenceDistributionStatsWidget,
	UserTrafficStatsWidget,
	PointTrafficStatsWidget,
	TierDistributionStatsWidget,
	GenderDistributionStatsWidget,
	PokuDailyPerformanceStatsWidget,
} from "Components/Widgets";

			
import {
	ageStatus,
	preferenceStatus,
} from './data';
export default class EarningWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			exchangeRatePerPartner:[],
			behaviorPerPartner:[],
			pointExchangeRate:[],
			behaviorPerPartnerHeader: [],
			fromReportingDate: null,
			toReportingDate: null,
			total_customer: 0,
			value_in_partner_pts: 0,
			value_in_poinpoku: 0,
		}
	}

	componentDidMount(){
		this.getReportingDate();
		this.getPointExchangedPerPartner();
		this.getTotalCustomer();
		this.getPointRate();
		this.getBehaviorPerPartner();
		this.getAllPointRate();
		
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
	
	getPointExchangedPerPartner() {
		service
      	.getPointExchangedPerPartner('coalition')
      	.then(response => {
			  console.log('getPointExchangedPerPartner', response.data.data);
			  this.setState({exchangeRatePerPartner: response.data.data})
		})
	}

	getTotalCustomer() {
		service
      	.getTotalCustomer('coalition')
      	.then(response => {
			  this.setState({total_customer: response.data.data.value})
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

	getBehaviorPerPartner() {
		service
      	.getBehaviorPerPartner()
      	.then(response => {
			  console.log('getBehaviorPerPartner', response.data.data);
			  this.setState({behaviorPerPartner: response.data.data, behaviorPerPartnerHeader: response.data.data[0].detail})
		})
	}

	getAllPointRate() {
		service
      	.getAllPointRate('coalition')
      	.then(response => {
			  console.log('getAllPointRate', response.data.data);
			  this.setState({pointExchangeRate: response.data.data})
		})
	}

	render() {
		const { match } = this.props;
		var items = []
		{this.state.behaviorPerPartner.map((item, index) => {
			items.push(item.detail)
		})}
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>TSEL | Coalitions Partnership</title>
					<meta name="description" content="Coalitions Partnership" />
				</Helmet>
				<PageTitleBar title={'Coalitions Partnership'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
				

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
						<RctCollapsibleCard heading="Point Exchange Rate" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell>Partner Name</TableCell>
													<TableCell align="right">Partner Currency</TableCell>
													<TableCell align="right">Value IN POKU</TableCell>
													<TableCell align="right">Latest Update</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
														
													{this.state.pointExchangeRate.map((n, index) => {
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
							<RctCollapsibleCard heading="Point Exchange Per Partner" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell>&nbsp;</TableCell>
													<TableCell align="right">Point</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
													{this.state.exchangeRatePerPartner.map(n => {
														return (
															<TableRow hover key={n.id}>
																<TableCell>{n.month_name}</TableCell>
																{/* <TableCell align="right">{n.sum_pts}</TableCell> */}
																<TableCell align="right">{n.detail.map((point) => point.sum_pts)}</TableCell>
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
					<RctCollapsibleCard heading="Customer Behaviour Per Partner" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<div className="table-responsive">
										<Table>
												<TableHead>
													<TableRow hover>
														<TableCell colSpan="1" align="center">&nbsp;</TableCell>
														<TableCell align="center"># Customers Linked</TableCell>
														<TableCell align="center" colSpan={this.state.behaviorPerPartner.length}># Customers with usage history</TableCell>
													</TableRow>
													<TableRow>
														<TableCell align="center">&nbsp;</TableCell>
														<TableCell align="center">(Alltime)</TableCell>
														{this.state.behaviorPerPartner.map((item, index) => {
														return (
															<TableCell colSpan="1" align="center">{item.month_name}</TableCell>
															)
														})}
													</TableRow>
												</TableHead>
												<TableBody>
													{this.state.behaviorPerPartnerHeader.map((item, index) => {
														return (
																<TableRow hover key={index}>
																	<TableCell>{item.partner_name}</TableCell>
																	<TableCell align="center">{item.count_customer_alltime}</TableCell>
																	{items.map((value, i) => {
																		return ( 
																		<>
																			<TableCell align="center">{value[index].count_customer_redeeming}</TableCell>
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
					<div className="col-sm-12 col-md-12 w-xs-half-block">
					{/* <RctCollapsibleCard heading="Download Voucher Purchase and Point Exchange History on Rewards Marketplace Dashboard" fullBlock>
					</RctCollapsibleCard> */}
					</div>
				</div>
			</div>
		)
	}
}
