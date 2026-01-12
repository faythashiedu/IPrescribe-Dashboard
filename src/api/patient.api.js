import axios from "axios";
import { useEffect } from "react";

export const testPatients = async () => {
  const token = localStorage.getItem("token");
  const tokenType = localStorage.getItem("token_type") || "Bearer";

  


  const res = await axios.get(
    "https://stagingapi.iprescribe.online/api/v1/admin/patients",
    {
      headers: {
        Authorization: `${tokenType} ${token}`,
      },
    }
  );

  return res.data;
};

import api from './axios';

api.get('/admin/patients')
   .then(res => console.log('Success', res))
   .catch(err => console.error(err.response?.status, err.response?.data));
