import commonAPI from "./commonAPI";
import serverURL from "./serverURL";

export const serverAPI=async()=>{
    return await commonAPI("GET",`${serverURL}/`,"");
}

export const registerAPI = async (userData) => {
  return await commonAPI(
    "POST",
    `${serverURL}/register/`,
    userData
  );
};

export const loginAPI=async(userData)=>{
    return await commonAPI("POST",`${serverURL}/login/`,userData);
}


// CATEGORY
export const getCategoriesAPI = async () => {
  return await commonAPI("GET", `${serverURL}/categories/`);
};


export const addCategoryAPI = async (formData) => {
  const token = localStorage.getItem("access_token");
  if (!token) {
    console.error("No token found in localStorage");
    return;
  }

  return await fetch(`${serverURL}/categories/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  }).then(async (res) => {
    const data = await res.json();
    return { status: res.status, data };
  });
};



export const getServicesByCategoryAPI = async (categoryId) => {
  return await commonAPI("GET", `${serverURL}/services/?category=${categoryId}`);
};

export const updateServiceAPI = async (id, data) => {
  return await commonAPI(
    "PUT",
    `${serverURL}/services/${id}/`,
    data,
    { "Content-Type": "multipart/form-data" }
  );
};

export const deleteServiceAPI = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/services/${id}/`);
};




export const updateCategoryAPI = async(id, reqbody) =>{
   return await commonAPI("PUT", `${serverURL}/categories/${id}/`, reqbody);

}


export const deleteCategoryAPI = async (id) => {
  return await commonAPI("DELETE", `${serverURL}/categories/${id}/`);
};

// SERVICE
export const getServicesAPI = async () => {
  return await commonAPI("GET", `${serverURL}/services/`);
};

export const addServiceAPI = async (formData) => {
    const token = localStorage.getItem("access_token");

    return await axios.post(
        `${BASE_URL}/services/`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        }
    );
};


export const getBookingsAPI = async () => {
  try {
    const token = localStorage.getItem("access_token");
    const res = await axios.get("http://localhost:8000/api/bookings/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res;
  } catch (error) {
    console.error("Error fetching bookings:", error);
    throw error;
  }
};

export const addComment = async (discussionId, commentData, headers) => {
  return axios.post(
    `http://localhost:5020/api/discussions/${discussionId}/comments/`,
    commentData,
    { headers }
  );
};
export const getdiscussion = async (headers) => {
  return commonAPI("GET", "http://localhost:5020/api/discussions/", { headers });
};
