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

export default class UpdateWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			dataSource: [],
			vouchers: [],
			voucherList: [],
			msisdnList: [],
			dataPartner: [],
			dataType:['In-app', 'SMS', 'E-Mail', 'In-app (Redirect URL)'],
			partner: '0',
			all_customer: '0',
			ads_id: 0,
			ads_type: 0,
			ads_type_existing: 0,
			ads_name: '',
			ads_status: 0,
			ads_image: '',
			ads_image_existing: '',
			ads_rank: 0,
			description: '',
			start_date: '',
			end_date: '',
			redirect_url: '',
			ads_code: '',
			target_msisdn: [],
			checkActive: '',
			checkNonActive: '',
			checkTesting: '',
			showInApp: false,
			showEmail: false,
			showSms: false,
			showStartEndDate : false,
			showVoucherList : false,
			showTargetMsisdn : false,
			showAdsImage : false,
			showRedirectUrl : false,
			showBroadcast: false,
			showAdsUrl: false,
			checkedCustomer: false
		 };
	   this.handleChangeAdsType = this.handleChangeAdsType.bind(this);
	   this.handleChangePartner = this.handleChangePartner.bind(this);
	   this.handleChangeGeneralAds = this.handleChangeGeneralAds.bind(this);
	   this.fileHandlerMsisdn = this.fileHandlerMsisdn.bind(this);
	   this.uploadImageChange = this.uploadImageChange.bind(this);
	   this.setChecked = this.setChecked.bind(this);
	   this.downloadFile = this.downloadFile.bind(this);
	   
   }

   handleChangeAdsType = (event) => {
		 event.preventDefault();
		//  console.log(event.target.value)
		 this.setState({ads_type: event.target.value})
		 if (event.target.value == 1) {
			this.setState({
				showStartEndDate : true,
				showVoucherList : true,
				showTargetMsisdn : true,
				showAdsImage : true,
				showRedirectUrl : false,
				showBroadcast: false,
				showAdsUrl: false,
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
				showAdsUrl: true,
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
				showAdsUrl: true,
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
				showAdsUrl: false,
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
				showAdsUrl: false,
				checkedCustomer: false,
				all_customer: '0',
				start_date: '',
				end_date: '',
			  }) 
		 }
		 
	//    console.log('changed')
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
		console.log('clientId', JSON.parse(localStorage.getItem('dataUser')).client_id)
		let formData = {
			ads_id: this.state.ads_id,
			ads_name: this.state.ads_name,
			ads_type: this.state.ads_type,
			ads_image: this.state.ads_image,
			ads_image_existing: this.state.ads_image_existing,
			ads_status: this.state.ads_status,
			partner: this.state.partner,
			all_customer: this.state.all_customer,
			description: this.state.description,
			vouchers: this.state.vouchers,
			// start_date: Moment(this.state.start_date).format('YYYY-MM-DD HH:mm:ss'),
			// end_date: Moment(this.state.end_date).format('YYYY-MM-DD HH:mm:ss'),
			start_date: Moment(this.state.start_date).format('YYYY-MM-DD 00:00:00'),
			end_date: Moment(this.state.end_date).format('YYYY-MM-DD 23:59:00'),
			redirect_url: this.state.redirect_url,
			target_msisdn: this.state.target_msisdn,
			clientId: JSON.parse(localStorage.getItem('dataUser')).client_id

		};
		
		service
      	.update(formData)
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
					console.log('file upload',e.target.result)
					self.setState({
						ads_image: e.target.result,
						ads_image_existing: e.target.result,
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

	downloadFile = (e) => {
		let row = [];
		let type;
		if (Object.keys(this.state.msisdnList).length > 0) {
			if (this.state.ads_type == '1' || this.state.ads_type == '2') {
				this.state.msisdnList.forEach((element) => {
					row.push({ msisdn: `${element.msisdn}`});
				});
				type = 'msisdn'
			}else{
				this.state.msisdnList.forEach((element) => {
					row.push({ email: `${element.email}`});
				});
				type = 'email'
			}
			
			const replacer = (key, value) => value === null ? '' : value; 
			const header = Object.keys(row[0]);
			let csv = row.map(row => header.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(','));
			csv.unshift(header.join(','));
			csv = csv.join('\r\n');
			var downloadLink = document.createElement("a");
			var blob = new Blob(["\ufeff", csv]);
			var url = URL.createObjectURL(blob);
			downloadLink.href = url;
			downloadLink.download = "poku-target-"+type+"-"+(Moment().format('YYYY-MM-DD'))+".csv";
			document.body.appendChild(downloadLink);
			downloadLink.click();
			document.body.removeChild(downloadLink);
		}else{
			if (this.state.ads_type == '1' || this.state.ads_type == '2') {
				NotificationManager.warning("Empty data, please upload your target msisdn");
			}else{
				NotificationManager.warning("Empty data, please upload your target email");
			}
			
		}
		
	}

	componentDidMount(){
		this.setState({
			showStartEndDate : true,
			showVoucherList : true,
			showTargetMsisdn : true,
			showAdsImage : true,
			showRedirectUrl : false,
			showBroadcast: false,
			showAdsUrl: false,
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
		
		service
      	.detail(this.props.match.params.id)
      	.then(response => {
			let dataList = [];
			var i = 0;
			if(response.data.data[0].voucherList && response.data.data[0].voucherList.length > 0){
				for (const item of response.data.data[0].voucherList) {
					i++;
					dataList[i] = item.voucher_id
				}
			}
			let checkActive;
			let checkNonActive;
			let checkTesting;
			if (response.data.data[0].status == 1) {
				checkActive = 'checked'
				checkNonActive = ''
				checkTesting = ''
			} else if (response.data.data[0].status == 0) {
				checkActive = ''
				checkNonActive = 'checked'
				checkTesting = ''
			} else if (response.data.data[0].status == 2) {
				checkActive = ''
				checkNonActive = ''
				checkTesting = 'checked'
			}else{
				checkActive = ''
				checkNonActive = ''
				checkTesting = ''
			}
			console.log(dataList)
			console.log(checkActive)
			console.log(checkNonActive)
			console.log(checkTesting)
			this.setState({
				ads_id: response.data.data[0].adsId,
				ads_name: response.data.data[0].adsName,
				ads_rank: response.data.data[0].adsRank,
				ads_type: response.data.data[0].type,
				ads_type_existing: response.data.data[0].type,
				start_date: Moment(response.data.data[0].startDate).format('YYYY-MM-DD 00:00:00'), //.format('MM/dd/yyyy HH:mm:ss')
				end_date: Moment(response.data.data[0].endDate).format('YYYY-MM-DD 23:59:00'),
				ads_image_existing: response.data.data[0].image,
				partner: response.data.data[0].partnerId,
				ads_code: response.data.data[0].adsCode,
				description: response.data.data[0].description,
				ads_status: response.data.data[0].status,
				redirect_url: response.data.data[0].adsLink,
				all_customer: response.data.data[0].allCustomer,
				vouchers: dataList,
				msisdnList: response.data.data[0].msisdnList,
				checkActive: checkActive,
				checkNonActive: checkNonActive,
				checkTesting: checkTesting,
			});
			console.log('start_datenya', Moment(response.data.data[0].startDate).format('YYYY-MM-DD HH:mm:ss'))
			console.log('end_datenya', Moment(response.data.data[0].endDate).format('YYYY-MM-DD HH:mm:ss'))
			if(response.data.data[0].allCustomer == '1'){
				this.setState({checkedCustomer: true})
				if (response.data.data[0].type == 1) {
					this.setState({
						showStartEndDate : true,
						showVoucherList : true,
						showTargetMsisdn : false,
						showAdsImage : true,
						showRedirectUrl : false,
						showBroadcast: false,
						showAdsUrl: false
					  })  
				 } else if (response.data.data[0].type == 2) {
					this.setState({
						showStartEndDate : false,
						showVoucherList : false,
						showTargetMsisdn : false,
						showAdsImage : false,
						showRedirectUrl : false,
						showBroadcast: true,
						showAdsUrl: true
					  })  
				 } else  if (response.data.data[0].type == 3) {
					this.setState({
						showStartEndDate : false,
						showVoucherList : false,
						showTargetMsisdn : false,
						showAdsImage : false,
						showRedirectUrl : false,
						showBroadcast: true,
						showAdsUrl: true
					  })  
				}else  if (response.data.data[0].type == 4) {
					this.setState({
						showStartEndDate : true,
						showVoucherList : false,
						showTargetMsisdn : false,
						showAdsImage : true,
						showRedirectUrl : true,
						showBroadcast: false,
						showAdsUrl: false
					  })  
				} else {
					this.setState({
						showStartEndDate : true,
						showVoucherList : true,
						showTargetMsisdn : false,
						showAdsImage : true,
						showRedirectUrl : false,
						showBroadcast: false,
						showAdsUrl: false
					  }) 
				 }
			}else{
				this.setState({checkedCustomer: false})
				if (response.data.data[0].type == 1) {
					this.setState({
						showStartEndDate : true,
						showVoucherList : true,
						showTargetMsisdn : true,
						showAdsImage : true,
						showRedirectUrl : false,
						showBroadcast: false,
						showAdsUrl: false
					  })  
				 } else if (response.data.data[0].type == 2) {
					this.setState({
						showStartEndDate : false,
						showVoucherList : false,
						showTargetMsisdn : false,
						showAdsImage : false,
						showRedirectUrl : false,
						showBroadcast: true,
						showAdsUrl: true
					  })  
				 } else  if (response.data.data[0].type == 3) {
					this.setState({
						showStartEndDate : false,
						showVoucherList : false,
						showTargetMsisdn : true,
						showAdsImage : false,
						showRedirectUrl : false,
						showBroadcast: true,
						showAdsUrl: true
					  })  
				}else  if (response.data.data[0].type == 4) {
					this.setState({
						showStartEndDate : true,
						showVoucherList : false,
						showTargetMsisdn : true,
						showAdsImage : true,
						showRedirectUrl : true,
						showBroadcast: false,
						showAdsUrl: false
					  })  
				} else {
					this.setState({
						showStartEndDate : true,
						showVoucherList : true,
						showTargetMsisdn : true,
						showAdsImage : true,
						showRedirectUrl : false,
						showBroadcast: false,
						showAdsUrl: false
					  }) 
				 }
			}

		  })
		  
		  Moment.locale('en');
	}
	render() {
		var downloadList;
		if (this.state.ads_type == '1' || this.state.ads_type == '2') {
			downloadList = `Msisdn`						
		} else {
			downloadList = `Email`
		}

		var checkDisable;
		if (this.state.ads_status == '1') {
			checkDisable = true						
		} else {
			checkDisable = false
		}
		return (
			<div className="formelements-wrapper">
				<PageTitleBar title={"Update Ads"} match={this.props.match} />
				<div className="row">
					<div className="col-sm-12 col-md-12 col-xl-12">
						<RctCollapsibleCard>
							<Form>
								<FormGroup>
									<Label for="ads_name">Ads Name</Label>
									<Input type="hidden" value={this.state.ads_id } name="ads_id" id="ads_id"/>
									<Input type="text" value={this.state.ads_name } onChange={ (e) => this.setState({ads_name: e.target.value })}  name="ads_name" id="ads_name" placeholder="Ads Name" required="required" />
								</FormGroup>
								<FormGroup row>
									<Col sm={6}>
										<Label for="partner">Partner</Label>
										<Input type="select" name="partner" id="partner" required="required"  options={this.state.partner} value={this.state.partner} options={this.state.partner} onChange={this.handleChangePartner}>
											<option value="0">-Select Partner-</option>
											{ this.state.dataPartner.map(({ id, name }, index) => {
											if (this.state.partner == id) {
												return (
													<option key={index} value={id} selected>{name}</option>
												)
											}else{
												return (
													<option key={index} value={id}>{name}</option>
												)
											}
										})}
										</Input>
									</Col>
									<Col sm={6}>
										<Label for="ads_type">Ads Type</Label>
										<Input type="select" name="ads_type" id="ads_type" required="required"  value={this.state.ads_type} onChange={this.handleChangeAdsType}>
										
										{ this.state.dataType.map((item, index) => {
											let no = index+1
											if (this.state.ads_type_existing == '1') {
												if (this.state.ads_type == no) {
													return (
														<option key={no} value={no} selected disabled>{item}</option>
													)
												}else{
													return (
														<option key={no} value={no} disabled>{item}</option>
													)
												}
											}else{
												if (this.state.ads_type == no) {
													return (
														<option key={no} value={no} selected>{item}</option>
													)
												}else{
													return (
														<option key={no} value={no}>{item}</option>
													)
												}
											}
										})}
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
											readOnly={checkDisable}
											showMonthDropdown
											dropdownMode = 'select'
											selected={Date.parse(this.state.start_date)}
											dateFormat="dd/MM/yyyy"
											onChange={value => this.setState({start_date: value })}
											placeholderText="Select start date"
											
											/>
										{/* <Input type="date" value={Moment(this.state.start_date).format('YYYY-MM-DD')} onChange={ (e) => this.setState({start_date: e.target.value })} name="start_date" id="start_date" placeholder="Start Date" /> */}
									</Col>
									<Col sm={6}>
										<Label for="end_date" sm={6}>End Date</Label>
										<DatePicker
											className="form-control"
											minDate={Date.parse(this.state.start_date)}
											showMonthDropdown
											dropdownMode = 'select'
											selected={Date.parse(this.state.end_date)}
											dateFormat="dd/MM/yyyy"
											onChange={value => this.setState({end_date: value })}
											placeholderText="Select end date"
											
											/>
										{/* <Input type="date" value={Moment(this.state.end_date).format('YYYY-MM-DD')} onChange={ (e) => this.setState({end_date: e.target.value })} name="end_date" id="end_date" placeholder="End Date" /> */}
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
													<Input type="radio" value="1" checked={this.state.checkActive} name="ads_status" onChange={ (e) => this.setChecked(e)}/>
													Active
												</Label>
											</Col>
											<Col sm={6}>
												<Label check>
													<Input type="radio" value="2" checked={this.state.checkTesting} name="ads_status" onChange={ (e) => this.setChecked(e)}/>
													Testing
												</Label>
											</Col>
											<Col sm={6}>
												<Label check>
													<Input type="radio" value="0" checked={this.state.checkNonActive}  name="ads_status" onChange={ (e) => this.setChecked(e)}/>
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
											readOnly={checkDisable}
											showMonthDropdown
											dropdownMode = 'select'
											selected={Date.parse(this.state.start_date)}
											dateFormat="dd/MM/yyyy"
											onChange={value => this.setState({start_date: value })}
											placeholderText="Select broadcast date"
											
											/>
										{/* <Input type="date" value={this.state.start_date } onChange={ (e) => this.setState({start_date: e.target.value })} name="start_date" id="start_date" placeholder="Broadcast Date" /> */}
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
									{this.state.all_customer == '1' ?
									<Col sm={6}>
										<Col sm={6}>
											<a className="btn btn-sm btn-success" style={{"padding-top":"15px"}} onClick={this.downloadFile} href="#">Download Target {downloadList} List</a>
										</Col>
									</Col>
									: ''}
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
								{this.state.showAdsUrl &&
								<FormGroup>
									<Label for="url">Ads Url &nbsp; : </Label>
									<Label> &nbsp;<a href={`${process.env.REACT_APP_CAMPAIGN}/dashboard?poku-campaign-id=${this.state.ads_code}`}  target="_blank">{`${process.env.REACT_APP_CAMPAIGN}/dashboard?poku-campaign-id=${this.state.ads_code}`}</a></Label>
								</FormGroup>
								}
								<FormGroup row>
								{this.state.showAdsImage &&
									<Col sm={6}>
										<Label for="ads_image">Ads Image</Label>
										<Input type="file" name="ads_image" id="ads_image" onChange={this.uploadImageChange} />
										<Input type="hidden" name="ads_image_existing" id="ads_image_existing" value={this.state.ads_image_existing }/>
										<FormText color="muted">
											Mohon upload image, dengan ukuran a pixel x b pixel, aspect ratio x:y
										</FormText>
									</Col>
									}
									{this.state.showTargetMsisdn &&
									<Col sm={6}>
										<Label for="File">Target {downloadList} List</Label>
										<Input type="file" onChange={this.fileHandlerMsisdn.bind(this)} name="file" id="File" />
										<FormText color="muted">
											Mohon upload file dengan ukuran 3MB
										</FormText>
										<a className="btn btn-sm btn-success" onClick={this.downloadFile} href="#">Download Target {downloadList} List</a>
									</Col>
									}
								</FormGroup>
								<FormGroup row>
									{this.state.showAdsImage &&
									<Col sm={6}>
										<img src={this.state.ads_image_existing ? this.state.ads_image_existing : (require('Assets/img/no-image.png')) } height="200px"/>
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
