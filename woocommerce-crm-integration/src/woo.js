const VERSION=process.env.WOOCOMMERCE_API_VERSION||"wc/v3";
function cfg(){const url=(process.env.WOOCOMMERCE_URL||"").replace(/\\/+$/,""),key=process.env.WOOCOMMERCE_CONSUMER_KEY,secret=process.env.WOOCOMMERCE_CONSUMER_SECRET;
 if(!url||!key||!secret)throw Error("Configure WooCommerce URL, consumer key and secret in .env");return{url,key,secret};}
async function request(endpoint){const{url,key,secret}=cfg(),auth=Buffer.from(`${key}:${secret}`).toString("base64");
 const r=await fetch(`${url}/wp-json/${VERSION}/${endpoint}`,{headers:{Authorization:`Basic ${auth}`,Accept:"application/json"}});
 const data=await r.json().catch(()=>({}));if(!r.ok)throw Error(data.message||`WooCommerce HTTP ${r.status}`);return data;}
async function customers(){return request("customers?per_page=100");}
async function orders(){return request("orders?per_page=100&orderby=date&order=desc");}
async function test(){await request("system_status");return true;}
module.exports={customers,orders,test};