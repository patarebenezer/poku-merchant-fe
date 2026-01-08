/**
 * Earning Dashboard
 */

import React, { Component, Fragment } from "react";
import {
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  FormText,
  Col,
} from "reactstrap";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import { dashboardService as service } from "../../../services/dashboard";
import { Helmet } from "react-helmet";
import Moment from "moment";

// intl messages
import IntlMessages from "Util/IntlMessages";

// page title bar
import PageTitleBar from "Components/PageTitleBar/PageTitleBar";

// rct collapsible card
import RctCollapsibleCard from "Components/RctCollapsibleCard/RctCollapsibleCard";

export default class VoucherWidgets extends Component {
  constructor(props) {
    super(props);
    this.state = {
	  customer_id: "",
	  msisdn: "",
      profiles: [],
      earnings: [],
      burnings: [],
      coalitions: [],
    };
	this.handleChangeCustomer = this.handleChangeCustomer.bind(this);
	this.handleChangeMsisdn = this.handleChangeMsisdn.bind(this);
	
  }

  handleChangeCustomer = (event) => {
    event.preventDefault();
    console.log("cust", event.target.value);
    this.setState({ customer_id: event.target.value });
  };

  handleChangeMsisdn = (event) => {
    event.preventDefault();
    console.log("msisdn", event.target.value);
    this.setState({ msisdn: event.target.value });
  };

  handleSearch = (e) => {
    e.preventDefault();
    service.getCSDashboardProfile(this.state.customer_id, this.state.msisdn).then((response) => {
      if (response.data) {
        console.log("getCSDashboardProfile", response.data.data);
        this.setState({ profiles: response.data.data });
      } else {
        console.log("getCSDashboardProfile not", response);
      }
    });

    service.getCSDashboardEarning(this.state.customer_id, this.state.msisdn).then((response) => {
      if (response.data) {
        console.log("getCSDashboardEarning", response.data.data);
        this.setState({ earnings: response.data.data });
      } else {
        console.log("getCSDashboardEarningnot ok", response);
      }
    });

    service.getCSDashboardBurning(this.state.customer_id, this.state.msisdn).then((response) => {
      if (response.data) {
        console.log("getCSDashboardBurning", response.data.data);
        this.setState({ burnings: response.data.data });
      } else {
        console.log("getCSDashboardBurning ok", response);
      }
    });

    service.getCSDashboardCoalition(this.state.customer_id, this.state.msisdn).then((response) => {
      if (response.data) {
        console.log("getCSDashboardCoalition", response.data.data);
        this.setState({ coalitions: response.data.data });
      } else {
        console.log("getCSDashboardCoalition ok", response);
      }
    });
  };

  componentDidMount() {}

  render() {
    const { match } = this.props;
    return (
      <div className="formelements-wrapper">
        <Helmet>
          <title>TSEL | Customer Service Dashboard</title>
          <meta name="description" content="Customer Service Dashboard" />
        </Helmet>
        <PageTitleBar
          title={"Customer Service Dashboard"}
          match={this.props.match}
        />
        <div className="row">
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard>
              <Form>
                <FormGroup row>
                  <Col sm={6}>
                    <Label for="partner">Customer ID</Label>
                    <Input
                      type="number"
                      name="customer_id"
                      id="customer_id"
                      required="required"
                      value={this.state.customer_id}
                      onChange={this.handleChangeCustomer}
                    />
                  </Col>
                  <Col sm={6} style={{ "padding-top": "30px" }}>
                    <Button
                      color="primary"
                      style={{ height: "40px" }}
                      onClick={this.handleSearch}
                      className="btn btn-block"
                    >
                      Submit
                    </Button>
                  </Col>
                </FormGroup>
              </Form>
            </RctCollapsibleCard>
          </div>
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard>
              <Form>
                <FormGroup row>
                  <Col sm={6}>
                    <Label for="partner">MSISDN</Label>
                    <div class="input-group input-group-xl mb-3">
                      <div className="input-group-prepend">
                        <span
                          className="input-group-text"
                          id="inputGroup-sizing-xl"
                        >
                          +62
                        </span>
                      </div>
                      <Input
                        type="number"
                        name="msisdn"
                        id="msisdn"
                        required="required"
                        value={this.state.msisdn}
                        onChange={this.handleChangeMsisdn}
                      />
                    </div>
                  </Col>
                  <Col sm={6} style={{ "padding-top": "30px" }}>
                    <Button
                      color="primary"
                      style={{ height: "40px" }}
                      onClick={this.handleSearch}
                      className="btn btn-block"
                    >
                      Submit
                    </Button>
                  </Col>
                </FormGroup>
              </Form>
            </RctCollapsibleCard>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Profile" fullBlock>
              <div className="table-responsive">
                <Table>
                  <TableHead>
                    <TableRow hover>
                      <TableCell align="center">MSISDN</TableCell>
                      <TableCell align="center">Name</TableCell>
                      <TableCell align="center">Gender</TableCell>
                      <TableCell align="center">Age</TableCell>
                      <TableCell align="center">Email</TableCell>
                      <TableCell align="center">Email Verified</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <Fragment>
                      {this.state.profiles.map((n, index) => {
                        return (
                          <TableRow hover key={index}>
                            <TableCell align="center">{n.msisdn}</TableCell>
                            <TableCell align="center">{n.name}</TableCell>
                            <TableCell align="center">{n.gender_mf}</TableCell>
                            <TableCell align="center">{n.age}</TableCell>
                            <TableCell align="center">{n.email}</TableCell>
                            <TableCell align="center">
                              {n.email_verification_status}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </Fragment>
                  </TableBody>
                </Table>
              </div>
            </RctCollapsibleCard>
          </div>

          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Earning" fullBlock>
              <div className="table-responsive">
                <Table>
                  <TableHead>
                    <TableRow hover>
                      <TableCell align="center">Datetime</TableCell>
                      <TableCell align="center">Merchant</TableCell>
                      <TableCell align="center">Nominal</TableCell>
                      <TableCell align="center">PTS Earned</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <Fragment>
                      {this.state.earnings.map((n, index) => {
                        return (
                          <TableRow hover key={index}>
                            <TableCell align="center">
                              {Moment(n.transaction_date).format(
                                "YYYY-MM-DD HH:mm:ss"
                              )}
                            </TableCell>
                            <TableCell align="center">
                              {n.partner_name}
                            </TableCell>
                            <TableCell align="center">{n.nominal}</TableCell>
                            <TableCell align="center">{n.pts_earned}</TableCell>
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

        <div className="row">
          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="Burning" fullBlock>
              <div className="table-responsive">
                <Table>
                  <TableHead>
                    <TableRow hover>
                      <TableCell align="center">Datetime</TableCell>
                      <TableCell align="center">Voucher Name</TableCell>
                      <TableCell align="center">PTS Burned</TableCell>
                      <TableCell align="center">Qty</TableCell>
                      <TableCell align="center">Status</TableCell>
                      <TableCell align="center">Swiped</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <Fragment>
                      {this.state.burnings.map((n, index) => {
                        return (
                          <TableRow hover key={index}>
                            <TableCell align="center">
                              {Moment(n.transaction_date).format(
                                "YYYY-MM-DD HH:mm:ss"
                              )}
                            </TableCell>
                            <TableCell align="center">
                              {n.voucher_name}
                            </TableCell>
                            <TableCell align="center">
                              {n.total_transaction}
                            </TableCell>
                            <TableCell align="center">{n.quantity}</TableCell>
                            <TableCell align="center">
                              {n.purchase_status}
                            </TableCell>
                            <TableCell align="center">
                              {n.swiped_status}
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </Fragment>
                  </TableBody>
                </Table>
              </div>
            </RctCollapsibleCard>
          </div>

          <div className="col-sm-12 col-md-6 w-xs-half-block">
            <RctCollapsibleCard heading="PTS Exchange" fullBlock>
              <div className="table-responsive">
                <Table>
                  <TableHead>
                    <TableRow hover>
                      <TableCell align="center">Datetime</TableCell>
                      <TableCell align="center">Partner Name</TableCell>
                      <TableCell align="center">Partner PTS</TableCell>
                      <TableCell align="center">POKU PTS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <Fragment>
                      {this.state.coalitions.map((n, index) => {
                        return (
                          <TableRow hover key={index}>
                            <TableCell align="center">
                              {Moment(n.transaction_date).format(
                                "YYYY-MM-DD HH:mm:ss"
                              )}
                            </TableCell>
                            <TableCell align="center">
                              {n.partner_name}
                            </TableCell>
                            <TableCell align="center">
                              {n.point_balance_deducted}
                            </TableCell>
                            <TableCell align="center">
                              {n.poku_point_earned}
                            </TableCell>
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
    );
  }
}
