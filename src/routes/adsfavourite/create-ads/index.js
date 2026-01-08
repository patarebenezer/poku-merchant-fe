/**
 * Create Ads Form
 */
import React, { Component } from 'react';
import {
	Button,
	Form,
	FormGroup,
	Label,
	Input,
	FormText,
	Col,
} from 'reactstrap';
import {ExcelRenderer} from 'react-excel-renderer';
import TagsInput from 'react-tagsinput'
import {adsService as service } from '../../../services/ads';
import 'react-tagsinput/react-tagsinput.css'

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// intl messages
import IntlMessages from 'Util/IntlMessages';
import { NotificationManager } from 'react-notifications';

// rct card box
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';

import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import Moment from 'moment';

export default class CreateWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			dataSource: [],
			vouchers: [],
			dataPartner: [],
			description:'',
			partner: '0',
			all_customer: '0',
			ads_type: '1',
			ads_name: '',
			ads_image: '',
			start_date: '',
			end_date: '',
			redirect_url: '',
			target_msisdn: [],
			ads_status: false,
			showInApp: false,
			showEmail: false,
			showSms: false,
			showStartEndDate : false,
			showVoucherList : false,
			showTargetMsisdn : false,
			showAdsImage : false,
			showRedirectUrl : false,
			showBroadcast: false,
			checkActive: '',
			checkNonActive: 'checked',
			checkTesting: '',
			checkedCustomer: false
		 };
	   this.handleChangeAdsType = this.handleChangeAdsType.bind(this);
	   this.handleChangePartner = this.handleChangePartner.bind(this);
	   this.handleChangeGeneralAds = this.handleChangeGeneralAds.bind(this);
	   this.fileHandlerMsisdn = this.fileHandlerMsisdn.bind(this);
	   this.uploadImageChange = this.uploadImageChange.bind(this);
	   this.setChecked = this.setChecked.bind(this);
   }

   handleChangeAdsType = (event) => {
		 event.preventDefault();
		 console.log(event.target.value)
		 this.setState({ads_type: event.target.value})
		 if (event.target.value == 1) {
			this.setState({
				showStartEndDate : true,
				showVoucherList : true,
				showTargetMsisdn : true,
				showAdsImage : true,
				showRedirectUrl : false,
				showBroadcast: false,
				checkedCustomer: false,
				all_customer: '0',
				start_date: '',
				end_date: '',
			  })  
		 } else if (event.target.value == 2) {
			this.setState({
				showStartEndDate : false,
				showVoucherList : false,
				showTargetMsisdn : false,
				showAdsImage : false,
				showRedirectUrl : false,
				showBroadcast: true,
				checkedCustomer: false,
				all_customer: '0',
				start_date: '',
				end_date: '',
			  })  
		 } else  if (event.target.value == 3) {
			this.setState({
				showStartEndDate : false,
				showVoucherList : false,
				showTargetMsisdn : true,
				showAdsImage : false,
				showRedirectUrl : false,
				showBroadcast: true,
				checkedCustomer: false,
				all_customer: '0',
				start_date: '',
				end_date: '',
			  })  
		}else  if (event.target.value == 4) {
			this.setState({
				showStartEndDate : true,
				showVoucherList : false,
				showTargetMsisdn : true,
				showAdsImage : true,
				showRedirectUrl : true,
				showBroadcast: false,
				checkedCustomer: false,
				all_customer: '0',
				start_date: '',
				end_date: '',
			  })  
		} else {
			this.setState({
				showStartEndDate : true,
				showVoucherList : true,
				showTargetMsisdn : true,
				showAdsImage : true,
				showRedirectUrl : false,
				showBroadcast: false,
				checkedCustomer: false,
				all_customer: '0',
				start_date: '',
				end_date: '',
			  }) 
		 }
		 
	   console.log('changed')
	}

	handleChangeGeneralAds= (event) => {
		event.persist();
		if(event.target.checked == true){
			this.setState({
				all_customer : '1',
				checkedCustomer: event.target.checked,
				showTargetMsisdn: false
			})
		}else{
			this.setState({
				all_customer : '0',
				checkedCustomer: event.target.checked,
				showTargetMsisdn: true
			})
		}
	}

	handleUpdateInput = (value) => {
		this.setState({
			dataSource: [
				value,
				value + value,
				value + value + value,
			],
		});
	};

	handleChangeVoucherList = (vouchers) => {
		console.log(vouchers)
		this.setState({vouchers:vouchers})
	}

	handleChangePartner = (event) => {
		event.preventDefault();
		console.log(event.target.value)
		this.setState({partner:event.target.value})
	}

	onSave = (e) => {
		e.preventDefault();
		let formData = {
			ads_name: this.state.ads_name,
			ads_type: this.state.ads_type,
			ads_image: this.state.ads_image,
			ads_status: this.state.ads_status,
			description: this.state.description,
			partner: this.state.partner,
			all_customer: this.state.all_customer,
			vouchers: this.state.vouchers,
			start_date: Moment(this.state.start_date).format('YYYY-MM-DD 00:00:00'),
			end_date: Moment(this.state.end_date).format('YYYY-MM-DD 23:59:00'),
			redirect_url: this.state.redirect_url,
			target_msisdn: this.state.target_msisdn,
			clientId: JSON.parse(localStorage.getItem('dataUser')).client_id

		};
		service
      	.add(formData)
      	.then(response => {
			if(response.data){
				if(response.data.responseCode == 200){
					this.props.history.push('/app/adsfavourite/list');
				}else{
					NotificationManager.warning(response.data.message);
				}
			}else{
				NotificationManager.warning(response.message);
			}
			
		})
	}

	uploadImageChange(event) {
		var self = this;
		if (event.target.files && event.target.files[0]) {
			let files = event.target.files;
			let reader = new FileReader();
			reader.readAsDataURL(files[0]);

			reader.onload = (e) => {
				var isBase64Valid = btoa(e.target.result);
				if (isBase64Valid) {
					// true if base64 formate
					self.setState({
						ads_image: e.target.result
					});
				} else {
					// false if not in base64 formate
					NotificationManager.warning('upload not valid');
				}
			}
		}

	}

	fileHandlerMsisdn = event => {
		let fileObj = event.target.files[0];
		ExcelRenderer(fileObj, (err, resp) => {
		  if (resp) {
			let listMsisdn = [];
			resp.rows.forEach((item, i) => {
			  if (i !== 0) {
				listMsisdn.push({
				  msisdn: item[0],
				});
			  }
			});
			this.setState({
				target_msisdn: listMsisdn
			});
			console.log(listMsisdn)
		  }
		});
	  };

	  
	  setChecked = (e) => {
		let checkActive;
		let checkNonActive;
		let checkTesting;
		
		if (e.target.value == 1) {
			checkActive = 'checked'
			checkNonActive = ''
			checkTesting = ''
		} else if (e.target.value == 0) {
			checkActive = ''
			checkNonActive = 'checked'
			checkTesting = ''
		} else if (e.target.value == 2) {
			checkActive = ''
			checkNonActive = ''
			checkTesting = 'checked'
		}else{
			checkActive = ''
			checkNonActive = ''
			checkTesting = ''
		}
		console.log(checkActive)
		console.log(checkNonActive)
		console.log(checkTesting)
		this.setState({
			ads_status: e.target.value,
			checkActive: checkActive,
			checkNonActive: checkNonActive,
			checkTesting: checkTesting,
		});
	}

	componentDidMount(){
		this.setState({
			showStartEndDate : true,
			showVoucherList : true,
			showTargetMsisdn : true,
			showAdsImage : true,
			showRedirectUrl : false,
			showBroadcast: false,
			checkedCustomer: false,
			all_customer: '0',
		  })
		service
      	.getPartner()
      	.then(response => {
			console.log(response.data)
			let dataPartner = [];
			response.data.data.forEach((item, i) => {
				dataPartner.push({
					id: item.partnerId,
					terminal_id: item.terminalId,
					name: item.partnerName,
					image: item.partnerImage
				})
			})
			this.setState({
				dataPartner: dataPartner,
			});

	  	})
	}
	render() {
		return (
			<div className="formelements-wrapper">
				<PageTitleBar title={"Create Ads"} match={this.props.match} />
				<div className="row">
					<div className="col-sm-12 col-md-12 col-xl-12">
						<RctCollapsibleCard>
							<Form>
								
								<FormGroup>
									<Label for="ads_name">Ads Name</Label>
									<Input type="text"  value={this.state.ads_name } onChange={ (e) => this.setState({ads_name: e.target.value })}  name="ads_name" id="ads_name" placeholder="Ads Name" required />
									
								</FormGroup>
								<FormGroup row>
									<Col sm={6}>
										<Label for="partner">Partner</Label>
										<Input type="select" name="partner" id="partner" required="required"  value={this.state.partner} onChange={this.handleChangePartner}>
											<option value="0" >-Select Partner-</option>
											{this.state.dataPartner.map(({ id, name }, index) => <option key={index} value={id} >{name}</option>)}
										</Input>
									</Col>
									<Col sm={6}>
										<Label for="ads_type">Ads Type</Label>
										<Input type="select" name="ads_type" id="ads_type" required="required"  value={this.state.ads_type} onChange={this.handleChangeAdsType}>
											<option value="1">In-app</option>
											<option value="2">SMS</option>
											<option value="3">E-Mail</option>
											<option value="4">In-app (Redirect URL)</option>
										</Input>
									</Col>
								</FormGroup>
								{this.state.showStartEndDate &&
								<FormGroup row>
									<Col sm={6}>
										<Label for="start_date" sm={6}>Start Date</Label>
										<DatePicker
											className="form-control"
											minDate={new Date()}
											showMonthDropdown
											dropdownMode = 'select'
											selected={this.state.start_date}
											dateFormat="dd/MM/yyyy"
											onChange={value => this.setState({start_date: value })}
											placeholderText="Select start date"
											selectsStart
											/>
									</Col>
									<Col sm={6}>
										<Label for="end_date" sm={6}>End Date</Label>
										<DatePicker
											className="form-control"
											minDate={this.state.start_date}
											showMonthDropdown
											dropdownMode = 'select'
											selected={this.state.end_date}
											dateFormat="dd/MM/yyyy"
											onChange={value => this.setState({end_date: value })}
											placeholderText="Select end date"
											selectsEnd
											/>
									</Col>
								</FormGroup>
								}
								
								<FormGroup row>
									<Col sm={6}>
										<Col sm={6}>
											<Label for="ads_status">Ads Status</Label>
										</Col>
										<Col sm={6}>
											<Col sm={6}>
												<Label check>
													<Input type="radio" value="1" name="ads_status" checked={this.state.checkActive} onChange={ (e) => this.setChecked(e)}/>
													Active
												</Label>
											</Col>
											<Col sm={6}>
												<Label check>
													<Input type="radio" value="2" name="ads_status" checked={this.state.checkTesting} onChange={ (e) => this.setChecked(e)}/>
													Testing
												</Label>
											</Col>
											<Col sm={6}>
												<Label check>
													<Input type="radio" value="0" checked='checked' checked={this.state.checkNonActive}  name="ads_status" onChange={ (e) => this.setChecked(e)}/>
													Non-active
												</Label>
											</Col>
										</Col>
									</Col>
									{this.state.showBroadcast &&
									<Col sm={6}>
										<Label for="start_date">Broadcast Date</Label>
										<DatePicker
											className="form-control"
											minDate={new Date()}
											showMonthDropdown
											dropdownMode = 'select'
											selected={this.state.start_date}
											dateFormat="dd/MM/yyyy"
											onChange={value => this.setState({start_date: value })}
											placeholderText="Select broadcast date"
											
											/>
									</Col>
									}
								</FormGroup>
								<FormGroup row>
								<Col sm={6}>
										<Col sm={6}>
											<Label for="general_ads">General Ads</Label>
										</Col>
										<Col sm={6}>
											<Col sm={6}>
												<Label check>
													<Input type="checkbox" name="general_ads" checked={this.state.checkedCustomer} value={this.state.all_customer} onChange={this.handleChangeGeneralAds} />
													All Customer
												</Label>
											</Col>
										</Col>
									</Col>
								</FormGroup>
								{this.state.showVoucherList &&
								<FormGroup>
									<Label for="vouchers">Voucher Id List</Label>
									<TagsInput name="vouchers" value={this.state.vouchers } onChange={ (e) => this.setState({vouchers: e.target.value })} onlyUnique={true} value={this.state.vouchers} inputProps={{placeholder: ''}} onChange={this.handleChangeVoucherList} />
								</FormGroup>
								}
								<FormGroup>
									<Label for="ads_name">Target Customer</Label>
									<Input type="textarea"  value={this.state.description } onChange={ (e) => this.setState({description: e.target.value })}  name="description" id="description" />
								</FormGroup>
								{this.state.showRedirectUrl &&
								<FormGroup>
									<Label for="url">Redirect Url</Label>
									<Input type="text" value={this.state.redirect_url } onChange={ (e) => this.setState({redirect_url: e.target.value })} name="redirect_url" id="redirect_url" />
								</FormGroup>
								}
								<FormGroup row>
								{this.state.showAdsImage &&
									<Col sm={6}>
										<Label for="ads_image">Ads Image</Label>
										<Input type="file" name="ads_image" id="ads_image" onChange={this.uploadImageChange} />
										<FormText color="muted">
											Mohon upload image, dengan ukuran a pixel x b pixel, aspect ratio x:y
										</FormText>
									</Col>
									}
									{this.state.showTargetMsisdn &&
									<Col sm={6}>
										<Label for="File">Target MSISDN List</Label>
										<Input type="file" onChange={this.fileHandlerMsisdn.bind(this)} name="file" id="File" />
										<FormText color="muted">
											Mohon upload file dengan ukuran 3MB
										</FormText>
									</Col>
									}
								</FormGroup>
								<FormGroup row>
									{this.state.showAdsImage &&
									<Col sm={6}>
										<img src={this.state.ads_image ? this.state.ads_image : (require('Assets/img/no-image.png')) } height="200px"/>
									</Col>
									}
								</FormGroup>
								<Button color="primary" onClick={this.onSave} className="btn btn-block">Submit</Button>
							</Form>
						</RctCollapsibleCard>
						
						
					</div>
					
				</div>
			</div>
		);
	}
}
