import { MailtrapClient } from "mailtrap";

import dotenv from "dotenv";
dotenv.config();


const TOKEN = "cd4d9319c3879ed1fc8b94d18631fcc6"; 
const ENDPOINT = "https://send.api.mailtrap.io/";

if (!TOKEN) {
  console.error("❌ Mailtrap token is missing. Check your .env file.");
  process.exit(1);
}


export const mailtrapclient= new MailtrapClient({
  token: TOKEN,
  endpoint: ENDPOINT
});

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Navya",
};


