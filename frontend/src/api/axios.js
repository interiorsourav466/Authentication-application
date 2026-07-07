import axios from "axios";


const api = axios.create({

  baseURL:
    "https://app.famunitehealthcare.com/api/v1/accounts",

  headers:{
    "Content-Type":"application/json"
  }

});


export default api;