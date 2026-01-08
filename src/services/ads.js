import axios from 'axios';

var config = {
  apiUrl: process.env.REACT_APP_API_URL
};

export const adsService = {
  list,
  detail,
  add,
  update,
  updateRank,
  favourite,
  setFavourite,
  getPartner
};

function list() {
	let token = JSON.parse(localStorage.getItem('accessToken'))
    let clientId = JSON.parse(localStorage.getItem('dataUser')).client_id
    return axios.request({
        method: 'get',
        url: `${config.apiUrl}/customerads/${clientId}`,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
            console.log("api failed", error)
        return error 
    })
}

function detail(id) {
	let token = JSON.parse(localStorage.getItem('accessToken'))
    let clientId = JSON.parse(localStorage.getItem('dataUser')).client_id
    return axios.request({
        method: 'get',
        url: `${config.apiUrl}/customeradsdetail/${clientId}?adsId=${id}`,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
            console.log("api failed", error)
        return error 
    })
}

function add(data) {
	let token = JSON.parse(localStorage.getItem('accessToken'))
	return axios.request({
            method: 'post',
            url: `${config.apiUrl}/insertnewads`,
            data: data,
            headers: {
                // 'Access-Control-Allow-Origin': '*',
                // 'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                // mode: 'cors'
            },       
        }).then((response) => {
            console.log("api success", response)
            return response
        })
        .catch((error) => {
            console.log("api failed", error)
            return error 
    })
  }

  function update(data) {
	let token = JSON.parse(localStorage.getItem('accessToken'))
    return axios.request({
        method: 'put',
        url: `${config.apiUrl}/updatenewads`,
        data: data,
        headers: {
            // 'Access-Control-Allow-Origin': '*',
            // 'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            // mode: 'cors'
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
        console.log("api failed", error)
        return error 
    })
  }

  function updateRank(data) {
	let token = JSON.parse(localStorage.getItem('accessToken'))
    let clientId = JSON.parse(localStorage.getItem('dataUser')).client_id
    return axios.request({
        method: 'put',
        url: `${config.apiUrl}/updateadsrank`,
        data: data,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
        console.log("api failed", error)
        return error 
    })
  }


function favourite() {
    let token = JSON.parse(localStorage.getItem('accessToken'))
    let clientId = JSON.parse(localStorage.getItem('dataUser')).client_id
    return axios.request({
        method: 'get',
        url: `${config.apiUrl}/portalfavoritvoucher/${clientId}`,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
            console.log("api failed", error)
        return error 
    })
}

function setFavourite(data) {
	let token = JSON.parse(localStorage.getItem('accessToken'))
    return axios.request({
        method: 'put',
        url: `${config.apiUrl}/favoritvoucher`,
        data: data,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
            console.log("api failed", error)
        return error 
    })
}


function getPartner() {
    return axios.request({
        method: 'get',
        url: `${config.apiUrl}/partnerewallet`,
        headers: {
            'Content-Type': 'application/json'
        },       
    }).then((response) => {
        console.log("api success", response)
        return response
    })
    .catch((error) => {
            console.log("api failed", error)
        return error 
    })
}
