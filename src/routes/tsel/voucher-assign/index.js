/**
 * Voucher Assign To Page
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
import { dashboardService as service } from '../../../services/dashboard';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { Helmet } from "react-helmet";
import { NotificationManager } from 'react-notifications';
import moment from 'moment';

// intl messages
import IntlMessages from 'Util/IntlMessages';

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// rct collapsible card
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';


const listDataDummy = [
	{
		"voucherAccessId": 1,
		"voucherId": "TA-adsad-asdasd",
		"voucherName": "tes",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-24T07:35:51.000Z",
		"endDate": "2020-12-24T07:35:51.000Z"
	},
	{
		"voucherAccessId": 2,
		"voucherId": null,
		"voucherName": "tis",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-24T07:35:51.000Z",
		"endDate": "2020-12-24T07:35:51.000Z"
	},
	{
		"voucherAccessId": 3,
		"voucherId": null,
		"voucherName": "Multivitamin a",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-24T08:44:04.000Z",
		"endDate": "2020-12-24T08:44:04.000Z"
	},
	{
		"voucherAccessId": 4,
		"voucherId": null,
		"voucherName": "Multivitamin b",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-24T08:44:05.000Z",
		"endDate": "2020-12-24T08:44:05.000Z"
	},
	{
		"voucherAccessId": 5,
		"voucherId": null,
		"voucherName": "TesVoucher a",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-24T08:44:05.000Z",
		"endDate": "2020-12-24T08:44:05.000Z"
	},
	{
		"voucherAccessId": 6,
		"voucherId": null,
		"voucherName": "TesVoucher b",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-24T08:44:05.000Z",
		"endDate": "2020-12-24T08:44:05.000Z"
	},
	{
		"voucherAccessId": 7,
		"voucherId": "TA-765-1003",
		"voucherName": "Pigeon Voucher",
		"partnerClientId": 1,
		"partnerClientName": "poku - web",
		"status": 1,
		"startDate": "2020-12-23T17:00:01.000Z",
		"endDate": "2020-12-31T16:59:59.000Z"
	}
]

export default class VoucherWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			partnerClientIdList: [],
			voucherAssignedList: [],
			dataVoucherAssignDetail: [],
			voucherId: '',
			voucherIdFormat: '',
			updateVoucherId: '',
			partnerClient: '',
			updatePartnerClient: '',
			vouchername: '',
			updateVoucherName: '',
			submit: [],
			update: [],
			onEditStatus: {
				status: false,
				rowKey: null
			},
			startDate: '',
			endDate: '',
			updateStartDate: '',
			updateEndDate: '',
			voucherStatus: '',
			updateVoucherStatus: '',
			statusList: [
				{
					id: 0,
					name: 'Inactive'
				},
				{
					id: 1,
					name: 'Active'
				}
			],
			sourceList: ["TADA", "SMILEFOKUS", "TELKOMSEL"],
			voucherSource: ''
		};
		this.handleChangePartnerClient = this.handleChangePartnerClient.bind(this);
	}

	handleChangePartnerClient = (event) => {
		event.preventDefault();
		console.log(event.target.value)
		this.setState({ partnerClient: event.target.value })
	}

	handleChangeVoucherSource = (event) => {
		console.log("PRINT SOURCE", event.target.value);
		this.setState({ voucherSource: event.target.value })
		if (event === 'TADA') {
			this.setState({ voucherIdFormat: "TA-" })
		} else if (event === 'SMILEFOKUS') {
			this.setState({ voucherIdFormat: "SF-" })
		} else if (event === 'TELKOMSEL') {
			this.setState({ voucherIdFormat: "TSEL-" })
		}
	}

	handleAssignVoucher = (e) => {
		e.preventDefault();
		if (this.isNull(this.state.partnerClient) || this.isNull(this.state.voucherId) || this.isNull(this.state.vouchername)) {
			return;
		}
		let payload = {
			voucherId: this.state.voucherId.trim(),
			voucherName: this.state.vouchername,
			partnerClientId: this.state.partnerClient
		}
		service
			.submitVoucherAssigned(payload)
			.then(response => {
				if (response.data.responseCode == 200) {
					console.log('submitVoucherPartnerList', response.data)
					NotificationManager.success('Voucher has been successfully Assined');
					this.getVoucherListAssign();
				} else {
					console.log('not ok', response)
					NotificationManager.success('Voucher Assign submission failed');
				}
			})
	}

	handleUpdateVoucher = (e) => {
		e.preventDefault();
		if (this.isNull(this.state.voucherId)) {
			return;
		}
		let formData = {
			voucherId: this.state.voucherId.trim(),
			clientId: JSON.parse(localStorage.getItem('dataUser')).client_id
		};
		service
			.updateVoucherAssigned(formData)
			.then(response => {
				if (response.data.responseCode == 200) {
					console.log('updateVoucherAssigned', response.data)
					NotificationManager.success('Voucher has been Updated');
					this.getVoucherListAssign();
				} else {
					console.log('not ok', response)
					NotificationManager.success('Voucher Updated failed');
				}
			})
		this.setState({ onEditStatus: { status: false, rowKey: index } })
	}

	componentDidMount() {
		this.getPortalClient();
		this.getVoucherPartnerList();
		this.getVoucherListAssign();
		this.getVoucherAssignedDetail(1)
	}

	isNull(data) {
		return data === null || data === undefined || data === "" || data.trim() === ""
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

	getPortalClient() {
		service
			.getPortalClient()
			.then(response => {
				this.setState({
					partnerClientIdList: response.data.data
				});

			})
	}

	getVoucherListAssign() {
		service
			.getVoucherAssigned()
			.then(response => {
				this.setState({
					voucherAssignedList: response.data.data
				});

			})
	}

	getVoucherAssignedDetail(voucherAccessId) {
		service
			.getVoucherAssignedDetail(voucherAccessId)
			.then(response => {
				this.setState({
					dataVoucherAssignDetail: response.data.data
				});

			})
	}

	render() {
		const { match } = this.props;
		return (
			<div className="formelements-wrapper">
				<Helmet>
					<title>TSEL | Voucher Assign To</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={"Voucher Assign To"} match={match} />
				<div className="row">
					<div className="col-sm-12 col-md-12 col-xl-12">
						<RctCollapsibleCard>
							<Form>
								<FormGroup row>
									<Col sm={3}>
										<Label for="voucherId">Voucher Source</Label>
										<Input type="select" name="partner" id="partner" required="required" value={this.state.voucherSource} onChange={this.handleChangeVoucherSource}>
											<option value="0" >-Select Source-</option>
											{this.state.sourceList.map((data, index) => <option key={index} value={data} >{data}</option>)}
										</Input>
									</Col>
									<Col sm={3}>
										<Label for="voucherId">Voucher ID</Label>
										<Input type="text" value={this.state.voucherId} onChange={(e) => this.setState({ voucherId: e.target.value })} name="voucherId" id="voucherId" placeholder={this.state.voucherIdFormat + this.state.voucherId} required />
									</Col>
									<Col sm={3}>
										<Label for="voucherId">Voucher Name</Label>
										<Input type="text" value={this.state.vouchername} onChange={(e) => this.setState({ vouchername: e.target.value })} name="vouchername" id="vouchername" placeholder="Voucher Name" required />
									</Col>
									<Col sm={3}>
										<Label for="partner">Partner Client Id</Label>
										<Input type="select" name="partner" id="partner" required="required" value={this.state.partnerClient} onChange={this.handleChangePartnerClient}>
											<option value="0" >-Select Partner-</option>
											{this.state.partnerClientIdList.map(({ clientId, clientName }, index) => <option key={index} value={clientId} >{clientName}</option>)}
										</Input>
									</Col>
								</FormGroup>
								<FormGroup row>
									<Col sm={3}>
										<Label for="startDate">Start Date</Label>
										<DatePicker
											className="form-control"
											minDate={new Date()}
											showMonthDropdown
											dropdownMode='select'
											selected={Date.parse(this.state.startDate)}
											dateFormat="dd-MM-yyyy"
											onChange={value => this.setState({ startDate: value })}
											placeholderText="Select Start Date"
										/>
									</Col>
									<Col sm={3}>
										<Label for="endDate">End Date</Label>
										<DatePicker
											className="form-control"
											minDate={this.state.startDate}
											showMonthDropdown
											dropdownMode='select'
											selected={Date.parse(this.state.endDate)}
											dateFormat="dd-MM-yyyy"
											onChange={value => this.setState({ endDate: value })}
											placeholderText="Select End Date"
										/>
									</Col>
									<Col sm={3}>
										<Label for="status">Status</Label>
										<Input type="select" name="status" id="status" required="required" value={this.state.voucherStatus} onChange={(event) => this.setState({ voucherStatus: event.target.value })}>
											{this.state.statusList.map(({ id, name }, index) => <option key={index} value={id} >{name}</option>)}
										</Input>
									</Col>
								</FormGroup>
								<FormGroup row>
									<Col sm={3}>
										<Button color="primary" onClick={this.handleAssignVoucher} className="btn btn-block">Assign Voucher</Button>
									</Col>
								</FormGroup>
							</Form>
						</RctCollapsibleCard>
					</div>
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-12 w-xs-half-block">
						<RctCollapsibleCard heading="Voucher Assign To" fullBlock>
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell>Partner Access Id</TableCell>
														<TableCell>Voucher ID</TableCell>
														<TableCell>Voucher Name</TableCell>
														<TableCell>Partner Client Id</TableCell>
														<TableCell>Start Date</TableCell>
														<TableCell>End Date</TableCell>
														<TableCell>Status</TableCell>
														<TableCell>Action</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
													<Fragment>
														{/* {listDataDummy.map((data, index) => { */}
															{this.state.voucherAssignedList.map((data, index) => {
															return (
																<TableRow hover key={index}>
																	<TableCell>
																		{
																			data.voucherAccessId
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<Input type="text" value={this.state.updateVoucherId} onChange={(e) => this.setState({ updateVoucherId: e.target.value })} name="voucherid" id="voucherid" placeholder="Voucher ID" required />
																			:
																			data.voucherId
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<Input type="text" value={this.state.updateVoucherName} onChange={(e) => this.setState({ updateVoucherName: e.target.value })} name="vouchername" id="vouchername" placeholder="Voucher Name" required />
																			:
																			data.voucherName
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<Input type="select" name="partner" id="partner" required="required" value={this.state.updatePartnerClient} onChange={(e) => this.setState({ updatePartnerClient: e.target.value })}>
																				{this.state.partnerClientIdList.map(({ clientId, clientName }, index) => <option key={index} value={clientId} >{clientName}</option>)}
																			</Input>
																			:
																			data.partnerClientName
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<DatePicker
																				className="form-control"
																				minDate={Date.parse(data.startDate)}
																				showMonthDropdown
																				dropdownMode='select'
																				selected={Date.parse(this.state.updateStartDate)}
																				dateFormat="dd-MM-yyyy"
																				onChange={value => this.setState({ updateStartDate: value })}
																				placeholderText={moment(data.startDate).format("DD-MM-YYYY")}
																			/>
																			:
																			moment(data.startDate).format("DD-MM-YYYY")
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<DatePicker
																				className="form-control"
																				minDate={new Date()}
																				showMonthDropdown
																				dropdownMode='select'
																				selected={Date.parse(this.state.updateEndDate)}
																				dateFormat="dd-MM-yyyy"
																				onChange={value => this.setState({ updateEndDate: value })}
																				placeholderText={moment(data.endDate).format("DD-MM-YYYY")}
																			/>
																			:
																			moment(data.endDate).format("DD-MM-YYYY")
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<Input type="select" name="partner" id="partner" required="required" value={this.state.updateVoucherStatus} onChange={(event) => this.setState({ updateVoucherStatus: event.target.value })}>
																				{this.state.statusList.sort().map(({ id, name }, index) => <option key={index} value={id} >{name}</option>)}
																			</Input>
																			:
																			data.status == 1 ? 'Active' : 'Inactive'
																		}
																	</TableCell>
																	<TableCell>
																		{this.state.onEditStatus.status && this.state.onEditStatus.rowKey === index ?
																			<>
																				<Button color="secondary" onClick={() => this.setState({ onEditStatus: { status: false, rowKey: index } })} className="btn btn-block">Cancel</Button>
																				<Button color="primary" onClick={this.handleUpdateVoucher} className="btn btn-block">Save</Button>
																			</>
																			:
																			<Button color="primary" onClick={() => this.setState({ onEditStatus: { status: true, rowKey: index }, updateVoucherId: data.voucherId, updatePartnerClient: data.partnerClientId, updateVoucherName: data.voucherName, updateVoucherStatus: data.status })} className="btn btn-block">Edit</Button>
																		}
																	</TableCell>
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