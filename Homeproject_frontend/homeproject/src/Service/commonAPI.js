import axios from 'axios';

const commonAPI = async (httpMethod, url, reqBody, reqHeader) => {
  // Automatically handle FormData headers
  let headers = reqHeader || {};
  if (!reqHeader && reqBody instanceof FormData) {
    headers = {}; // Let axios set multipart/form-data automatically
  } else if (!reqHeader) {
    headers = { "Content-Type": "application/json" };
  }

  const reqConfig = {
    method: httpMethod,
    url,
    data: reqBody,
    headers,
  };

  try {
    const res = await axios(reqConfig);
    return res;
  } catch (err) {
    // return full error response for better debugging
    if (err.response) return err.response;
    return err;
  }
};

export default commonAPI;
