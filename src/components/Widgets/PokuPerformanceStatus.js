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
import {dashboardService as service } from '../../services/dashboard';
import Moment from 'moment';

export default class PokuPerformanceStatus extends Component {
	constructor(props) {
		super(props);
		this.state = {
			poku_performance_summary: [],
		}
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
        this.getPokuPerformanceSummary(params);
	}
	
	getPokuPerformanceSummary(distribution) {
		service
      	.getPokuPerformanceSummary(distribution)
      	.then(response => {
			var total = 0;
			response.data.data.forEach(function(point){
				total += parseInt(point.pts_issued.replace(/,/g, ''));
			});
			var totalSum = total.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
			this.setState({poku_performance_summary: response.data.data, total_summary: totalSum})
		})
	}

	render() {
		return (
			<div className="col-sm-12 col-md-6 w-xs-half-block">
				<div className="dash-cards">
					<div className="lazy-up">
						<div className="card pt-30 mb-20">
						<RctCollapsibleCard heading="POKU Performance Summary" fullBlock>
							<div className="table-responsive">
								<Table>
									<TableHead>
										<TableRow hover>
											<TableCell>Month</TableCell>
											<TableCell align="right">PoinPOKU Issued</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
										<Fragment>
											{this.state.poku_performance_summary.map((n,index) => {
												return (
														<TableRow hover key={index}>
															<TableCell>{n.month_name}</TableCell>
															<TableCell align="right">{n.pts_issued}</TableCell>
														</TableRow>
													);
											})}
											<TableRow hover>
												<TableCell><h2><b>Total</b></h2></TableCell>
												<TableCell align="right"><h2><b>{this.state.total_summary}</b></h2></TableCell>
											</TableRow>
										</Fragment>
									</TableBody>
								</Table>
							</div>
						</RctCollapsibleCard>
					</div>
				</div>
			</div>
		</div>
		);
	}
}

