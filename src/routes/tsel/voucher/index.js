/**
 * Earning Dashboard
 */

import React, { Component, Fragment } from 'react';
import {
	Button,
	Form,
	FormGroup,
	Label,
	Input,
	FormText,
	Col,
} from 'reactstrap';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import {dashboardService as service } from '../../../services/dashboard';
import { Helmet } from "react-helmet";
import { NotificationManager } from 'react-notifications';

// intl messages
import IntlMessages from 'Util/IntlMessages';

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// rct collapsible card
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';


const dataSearch = [{
	id : "1",
	date: "09/09/2020",
	email: "darren@gmail.com",
},{
	id : "2",
	date: "10/09/2020",
	email: "r.firandika@gmail.com",
}]
			
export default class VoucherWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			dataPartner : [],
			dataVoucherUnassigned : [],
			dataVoucherList : [],
			voucher_id: '',
			partner:'',
			submit: [],
			delete: [],
		 };
	   this.handleChangePartner = this.handleChangePartner.bind(this);
   }

   handleChangePartner = (event) => {
		event.preventDefault();
		console.log(event.target.value)
		this.setState({partner:event.target.value})
	}

	handleSearch = (e) => {
		e.preventDefault();
		if(this.isNull(this.state.partner) || this.isNull(this.state.voucher_id)) {
			return;
		}
		let formData = {
			partnerId: this.state.partner,
			voucherId: this.state.voucher_id.trim(),
			clientId: JSON.parse(localStorage.getItem('dataUser')).client_id
		};
		service
      	.submitVoucherPartnerList(formData)
      	.then(response => {
			if(response.data.responseCode == 200){
				console.log('submitVoucherPartnerList', response.data)
				NotificationManager.success('Voucher has been successfully submitted');
				this.getVoucherPartnerFilter();
				this.getVoucherPartnerUnassigned();
				this.getVoucherPartnerList();
			}else{
				console.log('not ok', response)
				NotificationManager.success('Voucher submission failed');
			}
		})
	}

	handleDelete = (e) => {
		e.preventDefault();
		if(this.isNull(this.state.voucher_id)) {
			return;
		}
		let formData = {
			voucherId: this.state.voucher_id.trim(),
			clientId: JSON.parse(localStorage.getItem('dataUser')).client_id
		};
		service
      	.deleteVoucherPartnerList(formData)
      	.then(response => {
			if(response.data.responseCode == 200){
				console.log('deleteVoucherPartnerList', response.data)
				NotificationManager.success('Voucher has been successfully deleted');
				this.getVoucherPartnerFilter();
				this.getVoucherPartnerUnassigned();
				this.getVoucherPartnerList();
			}else{
				console.log('not ok', response)
				NotificationManager.success('Voucher deletion failed');
			}
		})
		this.setState({
			partner : '',
			voucher_id : '',
		})
	}

	componentDidMount(){
		this.getVoucherPartnerFilter();
		this.getVoucherPartnerUnassigned();
		this.getVoucherPartnerList();
	}

	isNull(data) {
		return data === null || data === undefined || data === "" || data.trim() === ""
	}

	getVoucherPartnerFilter() {
		service
      	.getVoucherPartnerFilter()
      	.then(response => {
			this.setState({
				dataPartner: response.data.data
			});

	  	})
	}

	getVoucherPartnerUnassigned() {
		service
      	.getVoucherPartnerUnassigned()
      	.then(response => {
			this.setState({
				dataVoucherUnassigned: response.data.data
			});

	  	})
	}

	getVoucherPartnerList() {
		service
      	.getVoucherPartnerList()
      	.then(response => {
			this.setState({
				dataVoucherList: response.data.data
			});

	  	})
	}

	render() {
		const { match } = this.props;
		return (
			<div className="formelements-wrapper">
				<Helmet>
					<title>TSEL | Voucher List Per Partner</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={"Voucher List Per Partner"} match={this.props.match} />
				<div className="row">
					{/* <div className="col-sm-12 col-md-6 col-xl-6">
						<RctCollapsibleCard>
							<Form>
								<FormGroup row>
									<Col sm={6}>
									<Label for="partner">Partner</Label>
									<Input type="select" name="partner" id="partner" required="required"  value={this.state.partner} onChange={this.handleChangePartner}>
										<option value="0" >-Select Partner-</option>
										{this.state.dataPartner.map(({ partner_id, partner_name }, index) => <option key={index} value={partner_id} >{partner_name}</option>)}
									</Input>
									</Col>
									<Col sm={6}>
									<Label for="voucher_id">Voucher ID</Label>
									<Input type="text"  value={this.state.voucher_id } onChange={ (e) => this.setState({voucher_id: e.target.value })}  name="voucher_id" id="voucher_id" placeholder="Voucher ID" required />
									</Col>
								</FormGroup>
								<FormGroup row>
									<Col sm={6}>
										<Button color="primary" onClick={this.handleSearch} className="btn btn-block">Submit</Button>
									</Col>
									<Col sm={6}>
										<Button color="danger" onClick={this.handleDelete} className="btn btn-block">Delete</Button>
									</Col>
								</FormGroup>
							</Form>
						</RctCollapsibleCard>
					</div> */}
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						{/* <RctCollapsibleCard heading="Unassigned Voucher" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<div className="table-responsive">
										<Table>
											<TableHead>
												<TableRow hover>
													<TableCell>Voucher ID</TableCell>
													<TableCell>Voucher Name</TableCell>
												</TableRow>
											</TableHead>
											<TableBody>
												<Fragment>
												{this.state.dataVoucherUnassigned.map((data, index) => {
													return (
														<TableRow hover key={index}>
															<TableCell>{data.voucher_id}</TableCell>
															<TableCell>{data.voucher_name}</TableCell>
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
						</RctCollapsibleCard> */}
					</div>
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
						<RctCollapsibleCard heading="Voucher List Per Partner" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<div className="table-responsive">
										<Table>
											<TableHead>
												<TableRow hover>
												<TableCell>Partner Name</TableCell>
												<TableCell>Voucher Name</TableCell>
												<TableCell>Valid Voucher Date</TableCell>
												<TableCell>Qty Voucher</TableCell>
												<TableCell>Admin</TableCell>
												</TableRow>
											</TableHead>
											<TableBody>
												<Fragment>
												{this.state.dataVoucherList.map((data, index) => {
													return (
														<TableRow hover key={index}>
															<TableCell>{data.partner_name || "-"}</TableCell>
															<TableCell>{data.voucher_name || "-"}</TableCell>
															<TableCell>{data.voucher_date || "-"}</TableCell>
															<TableCell>{data.quantity || "-"}</TableCell>
															<TableCell>{data.admin_id || "-"}</TableCell>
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
			</div>
		)
	}
}
