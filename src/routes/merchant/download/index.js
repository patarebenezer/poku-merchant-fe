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

const dataCustomer = [{
	id : "1",
	name : "Rian",
	gender: "Male",
	age: "30",
	dob: "1989-11-23",
	preference: "A,B,C,D",
	tier: "",
	ads_received: "",
	channel: "Poku",
	status: "Active",
	date: "2020-07-21",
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
			
export default class DownloadWidgets extends Component {
	render() {
		const { match } = this.props;
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>Donwload | Dashboard</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Donwload Dashboard'} match={match} />
				<div className="row">
						<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										
										<RctCollapsibleCard heading="Earning History" fullBlock>
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell align="center">Trx ID</TableCell>
													<TableCell align="center">Datetime</TableCell>
													<TableCell align="center">Merchant Name</TableCell>
													<TableCell align="center">Customer ID</TableCell>
													<TableCell align="center">Trx type</TableCell>
													<TableCell align="center">Trx Nominal</TableCell>
													<TableCell align="center">Point Issued</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
													{dataPoint.map(n => {
														return (
															<TableRow hover key={n.id}>
																<TableCell align="center">{n.id}</TableCell>
																<TableCell align="center">{n.m1}</TableCell>
																<TableCell align="center">{n.m2}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
															</TableRow>
														);
													})}
													</Fragment>
												</TableBody>
											</Table>
										</div>
										</RctCollapsibleCard>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										
										<RctCollapsibleCard heading="Ratting History - TSEL Pivot" fullBlock>
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell align="center">Customer ID</TableCell>
													<TableCell align="center">Score</TableCell>
													<TableCell align="center">Sub-score 1</TableCell>
													<TableCell align="center">Sub-score 2</TableCell>
													<TableCell align="center">Sub-score 3</TableCell>
													<TableCell align="center">Feedback</TableCell>
													<TableCell align="center">Datetime</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
													{dataPoint.map(n => {
														return (
															<TableRow hover key={n.id}>
																<TableCell align="center">{n.id}</TableCell>
																<TableCell align="center">{n.m1}</TableCell>
																<TableCell align="center">{n.m2}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.total}</TableCell>
															</TableRow>
														);
													})}
													</Fragment>
												</TableBody>
											</Table>
										</div>
										</RctCollapsibleCard>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										
										<RctCollapsibleCard heading="Customer Information" fullBlock>
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell align="center">Customer ID</TableCell>
													<TableCell align="center">Customer Name</TableCell>
													<TableCell align="center">MSISDN</TableCell>
													<TableCell align="center">Email</TableCell>
													<TableCell align="center">Gender</TableCell>
													<TableCell align="center">Age</TableCell>
													<TableCell align="center">DOB</TableCell>
													<TableCell align="center">Preference</TableCell>
													<TableCell align="center">Tier</TableCell>
													<TableCell align="center">Join Date</TableCell>
													<TableCell align="center">Partner Connected</TableCell>
													<TableCell align="center">Connection Date</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
													{dataPoint.map(n => {
														return (
															<TableRow hover key={n.id}>
																<TableCell align="center">{n.id}</TableCell>
																<TableCell align="center">{n.m1}</TableCell>
																<TableCell align="center">{n.m2}</TableCell>
																<TableCell align="center">{n.id}</TableCell>
																<TableCell align="center">{n.m1}</TableCell>
																<TableCell align="center">{n.m2}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
															</TableRow>
														);
													})}
													</Fragment>
												</TableBody>
											</Table>
										</div>
										</RctCollapsibleCard>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										
										<RctCollapsibleCard heading="HISTORICAL ADVERTISEMENT – SMS &amp; Email" fullBlock>
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell align="center">Ads ID</TableCell>
													<TableCell align="center">Ads Name</TableCell>
													<TableCell align="center">Channel</TableCell>
													<TableCell align="center">Date</TableCell>
													<TableCell align="center">#Sent</TableCell>
													<TableCell align="center">#Engaged</TableCell>
													<TableCell align="center">%Engaged</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
													{dataPoint.map(n => {
														return (
															<TableRow hover key={n.id}>
																<TableCell align="center">{n.id}</TableCell>
																<TableCell align="center">{n.m1}</TableCell>
																<TableCell align="center">{n.m2}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.m3}</TableCell>
																<TableCell align="center">{n.total}</TableCell>
															</TableRow>
														);
													})}
													</Fragment>
												</TableBody>
											</Table>
										</div>
										</RctCollapsibleCard>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										
										<RctCollapsibleCard heading="CUSTOMER INFORMATION" fullBlock>
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
													<TableCell align="center">Customer ID</TableCell>
													<TableCell align="center">Customer Name</TableCell>
													<TableCell align="center">Gender</TableCell>
													<TableCell align="center">Age</TableCell>
													<TableCell align="center">DOB</TableCell>
													<TableCell align="center">Preference</TableCell>
													<TableCell align="center">Tier</TableCell>
													<TableCell align="center">Ads Received</TableCell>
													<TableCell align="center">Channel</TableCell>
													<TableCell align="center">Status</TableCell>
													<TableCell align="center">Date</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
													{dataCustomer.map(n => {
														return (
															<TableRow hover key={n.id}>
																<TableCell align="center">{n.id}</TableCell>
																<TableCell align="center">{n.name}</TableCell>
																<TableCell align="center">{n.gender}</TableCell>
																<TableCell align="center">{n.age}</TableCell>
																<TableCell align="center">{n.dob}</TableCell>
																<TableCell align="center">{n.preference}</TableCell>
																<TableCell align="center">{n.tier}</TableCell>
																<TableCell align="center">{n.ads_received}</TableCell>
																<TableCell align="center">{n.channel}</TableCell>
																<TableCell align="center">{n.status}</TableCell>
																<TableCell align="center">{n.date}</TableCell>
															</TableRow>
														);
													})}
													</Fragment>
												</TableBody>
											</Table>
										</div>
										</RctCollapsibleCard>
								</div>
							</div>
						</div>
					</div>
				</div>

			</div>
		)
	}
}
