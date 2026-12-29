// export const baseUrl = "https://dev.backend.mobigarage.com/";

export const baseUrl =
  import.meta.env.REACT_APP_PROD_ENV === "TRUE"
    ? import.meta.env.REACT_APP_PROD_BASE_URL
    : import.meta.env.REACT_APP_DEV_BASE_URL;

export const version = "v1/";
export const mode = "mp/";
export const role = "admin/";
export const vrp = "vrp/";
export const spares = "spares/";
export const newPhones = "new_phones/";
export const login = "login/";
export const retailers = "retailers/"
export const orders = "orders/"
export const inventory = "inventory/"
export const bulk_deals = "bulk_deals/"

const uploadImageEndPoint = "upload?file_name=hmmm.zip";

export const uploadImageUrl = `${baseUrl}${version}${mode}accounts/${uploadImageEndPoint}`;

export const retailersListUrl = `${baseUrl}${version}${mode}${role}${retailers}`
export const ordersListUrl = `${baseUrl}${version}${mode}${role}${orders}`

const coupons ='coupons/' 

export const couponListUrl=`${baseUrl}${version}${mode}${coupons}`

const filterEndPoint = (category) => `${baseUrl}${version}${mode}${category}/filter_v3`;

export const filterUrl = (category) => filterEndPoint(category);
